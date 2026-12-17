import { afterEach, describe, expect, it, vi } from 'vitest';
import { guardSubmission, HONEYPOT_KEY } from '../../lib/formGuard.mjs';
import { hasValidApiKey } from '../../lib/apiAuth.mjs';
import { checkUploads } from '../../lib/uploads.mjs';
import { csvCell } from '../../lib/sheetSync.mjs';
import { HONEYPOT_KEY as CLIENT_HONEYPOT_KEY } from '../components/forms/HoneypotField';

const ORIGIN = 'https://www.capitalmotorcars.com';
const lead = { Name: 'Ann Lee', Email: 'ann@example.com', Phone: '(201) 555-0123' };
// jsdom's AbortSignal has no timeout(); Node's does.
AbortSignal.timeout ??= () => new AbortController().signal;
let nextIp = 1;
const request = (body: unknown, headers: Record<string, string> = {}) => ({
  body,
  headers: { origin: ORIGIN, 'x-forwarded-for': `10.0.0.${nextIp++}`, ...headers },
});
const b64 = (s: string) => Buffer.from(s, 'latin1').toString('base64');
const JPG = b64('\xff\xd8\xff\xe0 some jpeg bytes');
const PDF = b64('%PDF-1.7 some pdf bytes');

const countClient = (result: unknown) => {
  const query: Record<string, unknown> = {};
  for (const m of ['from', 'select', 'eq', 'gte']) query[m] = vi.fn(() => query);
  query.abortSignal = vi.fn(async () => result);
  return query;
};

describe('guardSubmission', () => {
  it('accepts a normal lead', async () => {
    expect(await guardSubmission('contact', request(lead))).toEqual({ ok: true, body: lead });
  });

  it('accepts a preview deployment posting to itself', async () => {
    const req = request(lead, { origin: 'https://x.vercel.app', host: 'x.vercel.app' });
    expect((await guardSubmission('contact', req)).ok).toBe(true);
  });

  it('rejects missing and foreign origins', async () => {
    expect(await guardSubmission('contact', { body: lead, headers: {} })).toMatchObject({ status: 403 });
    const foreign = request(lead, { origin: 'https://evil.example', host: 'www.capitalmotorcars.com' });
    expect(await guardSubmission('contact', foreign)).toMatchObject({ status: 403 });
  });

  it('shares the honeypot name with the client, rejects it filled and strips it empty', async () => {
    expect(CLIENT_HONEYPOT_KEY).toBe(HONEYPOT_KEY);
    expect(await guardSubmission('contact', request({ ...lead, [HONEYPOT_KEY]: 'x' }))).toMatchObject({ status: 400 });
    expect(await guardSubmission('contact', request({ ...lead, [HONEYPOT_KEY]: '' }))).toEqual({ ok: true, body: lead });
  });

  it.each([
    [null],
    [[lead]],
    [{ ...lead, Email: 'nope' }],
    [{ ...lead, Phone: '12' }],
    [{ ...lead, Name: '' }],
    [{ ...lead, Message: 'x'.repeat(5001) }],
    [{ ...lead, Message: { nested: true } }],
  ])('rejects invalid body %#', async (body) => {
    expect(await guardSubmission('contact', request(body))).toMatchObject({ status: 400 });
  });

  it('limits repeated submissions from one IP only', async () => {
    const headers = { 'x-forwarded-for': '192.0.2.1' };
    for (let i = 0; i < 10; i++) {
      expect((await guardSubmission('trade-in', request(lead, headers))).ok).toBe(true);
    }
    expect(await guardSubmission('trade-in', request(lead, headers))).toMatchObject({ status: 429 });
    expect((await guardSubmission('trade-in', request(lead))).ok).toBe(true);
  });

  it('applies the shared database limit but lets customers through if the lookup fails', async () => {
    expect(await guardSubmission('contact', request(lead), countClient({ count: 20 }))).toMatchObject({ status: 429 });
    expect((await guardSubmission('contact', request(lead), countClient({ count: 19 }))).ok).toBe(true);
    expect((await guardSubmission('contact', request(lead), countClient({ error: { message: 'down' } }))).ok).toBe(true);
  });
});

describe('checkUploads', () => {
  it('keeps real files, fixing the name and extension', () => {
    const { body } = checkUploads('credit', { Document1FileName: '../pay<b>.exe', Document1Base64: PDF });
    expect(body).toEqual({ Document1FileName: '_pay_b_.pdf', Document1Base64: PDF });
    const photos = checkUploads('trade-in', { ExteriorPhotos: [{ filename: 'car.jpeg', base64: JPG }] });
    expect(photos.body?.ExteriorPhotos).toEqual([{ filename: 'car.jpg', base64: JPG }]);
  });

  it('rejects disguised files, PDFs as photos and too many photos', () => {
    expect(checkUploads('credit', { Document1FileName: 'a.pdf', Document1Base64: b64('MZ program') }).error).toBeTruthy();
    expect(checkUploads('credit', { Document1FileName: 'a.svg', Document1Base64: b64('<svg onload=x>') }).error).toBeTruthy();
    expect(checkUploads('trade-in', { InteriorPhotos: [{ filename: 'a.jpg', base64: PDF }] }).error).toBeTruthy();
    const six = Array(6).fill({ filename: 'a.jpg', base64: JPG });
    expect(checkUploads('trade-in', { InteriorPhotos: six }).error).toBeTruthy();
  });

  it('drops files from contact leads', () => {
    expect(checkUploads('contact', { ...lead, ExteriorPhotos: [{ filename: 'a.jpg', base64: JPG }] }).body).toEqual(lead);
  });
});

describe('hasValidApiKey', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('accepts only the right header and fails closed', () => {
    vi.stubEnv('CMC_API_KEY', 'right');
    expect(hasValidApiKey({ headers: { 'x-cmc-api-key': 'right' } })).toBe(true);
    expect(hasValidApiKey({ headers: { 'x-cmc-api-key': 'wrong' } })).toBe(false);
    expect(hasValidApiKey({ headers: {} })).toBe(false);
    vi.stubEnv('CMC_API_KEY', '');
    expect(hasValidApiKey({ headers: { 'x-cmc-api-key': '' } })).toBe(false);
  });
});

describe('csvCell', () => {
  it('neutralises formulas and escapes quotes', () => {
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`);
    expect(csvCell(' @SUM(1)')).toBe(`"' @SUM(1)"`);
    expect(csvCell("Ann O'Neil")).toBe(`"Ann O'Neil"`);
    expect(csvCell(undefined)).toBe('""');
  });
});
