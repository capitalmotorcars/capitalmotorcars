/**
 * Gatekeeper for the public form endpoints. Runs before anything is saved,
 * emailed or sent to a paid API: origin -> honeypot -> validation -> rate limit.
 *
 * Origin and honeypot checks stop simple bots only; a script can forge both.
 * The rate limit is what bounds the damage. It counts in memory per server
 * instance and also in form_submissions, which is shared by all instances.
 */
import { getAllowedOrigins } from './httpCors.mjs';
import { withClientGeo } from './clientGeo.mjs';
import { validateCreditApplication } from './processCreditApplication.mjs';
import { checkUploads } from './uploads.mjs';

/** Hidden form field that people never see. Keep in sync with src/components/forms/HoneypotField.tsx. */
export const HONEYPOT_KEY = 'CmcExtraInfo';

const MINUTE = 60_000;
/** Contact is higher because visitors at an event can share one Wi-Fi address. */
const LIMITS = {
  contact: { max: 20, windowMs: 10 * MINUTE },
  credit: { max: 10, windowMs: 60 * MINUTE },
  'trade-in': { max: 10, windowMs: 60 * MINUTE },
  email: { max: 5, windowMs: 10 * MINUTE },
};

const MAX_FIELDS = 120;
const MAX_TEXT = 5000;
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

const reject = (status, error) => ({ ok: false, status, error });

function isAllowedOrigin(headers) {
  const origin = headers?.origin;
  if (typeof origin !== 'string') return false;
  if (getAllowedOrigins().includes(origin)) return true;
  // Preview deployments post to their own hostname.
  try {
    return new URL(origin).host === headers.host;
  } catch {
    return false;
  }
}

function validateFields(type, body) {
  const entries = Object.entries(body);
  if (entries.length > MAX_FIELDS) return 'Too many fields';
  for (const [key, value] of entries) {
    if (key === 'ExteriorPhotos' || key === 'InteriorPhotos') continue;
    if (key === 'Document1Base64' || key === 'Document2Base64') continue;
    if (value != null && typeof value === 'object') return 'Invalid field value';
    if (String(value).length > MAX_TEXT) return 'One of the fields is too long';
  }

  if (type === 'credit') {
    const { valid, error } = validateCreditApplication(body);
    if (!valid) return error;
  } else {
    for (const key of ['Name', 'Email', 'Phone']) {
      if (typeof body[key] !== 'string' || !body[key].trim()) {
        return 'Name, Email, and Phone are required';
      }
    }
    if (body.Phone.replace(/\D/g, '').length < 7) return 'Please enter a valid phone number';
  }
  if (!EMAIL.test(String(body.Email).trim())) return 'Please enter a valid email address';
  return null;
}

const hits = new Map();

function overMemoryLimit(type, ip, { max, windowMs }) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }
  const key = `${type}:${ip}`;
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

/** Fails open: a database problem must not block a real customer. */
async function overDatabaseLimit(type, ip, { max, windowMs }, supabase) {
  if (!supabase || ip === 'Unknown') return false;
  try {
    const { count, error } = await supabase
      .from('form_submissions')
      .select('id', { count: 'exact', head: true })
      .eq('type', type)
      .eq('payload->>IP', ip)
      .gte('created_at', new Date(Date.now() - windowMs).toISOString())
      .abortSignal(AbortSignal.timeout(3000));
    if (error) {
      console.warn('[FormGuard] Rate-limit lookup failed:', error.message);
      return false;
    }
    return (count ?? 0) >= max;
  } catch (err) {
    console.warn('[FormGuard] Rate-limit lookup threw:', err instanceof Error ? err.message : err);
    return false;
  }
}

/**
 * @param {'contact' | 'credit' | 'trade-in' | 'email'} type
 * @param {{ body?: unknown, headers?: Record<string, string | string[] | undefined> }} req
 * @param {any} [supabase] Client used for the shared rate limit.
 * @returns {Promise<{ ok: true, body: Record<string, any> } | { ok: false, status: number, error: string }>}
 */
export async function guardSubmission(type, req, supabase) {
  if (!isAllowedOrigin(req.headers)) return reject(403, 'Request not allowed');

  const raw = req.body;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return reject(400, 'Invalid request body');
  }
  const { [HONEYPOT_KEY]: honeypot, ...fields } = raw;
  // Report an error rather than fake success, so autofill can never silently lose a lead.
  if (honeypot) return reject(400, 'Unable to submit. Please call us at (201) 509-5555.');

  const fieldError = validateFields(type, fields);
  if (fieldError) return reject(400, fieldError);

  const { body, error: uploadError } = checkUploads(type, fields);
  if (uploadError) return reject(400, uploadError);

  const { IP: ip } = withClientGeo({}, req.headers);
  const limit = LIMITS[type];
  if (overMemoryLimit(type, ip, limit) || (await overDatabaseLimit(type, ip, limit, supabase))) {
    return reject(429, 'Too many submissions. Please try again later or call us at (201) 509-5555.');
  }
  return { ok: true, body };
}
