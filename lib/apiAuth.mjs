import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value) => createHash('sha256').update(value).digest();

/**
 * Check the staff API key. Header only: keys in URLs leak through server logs,
 * browser history and shared links. Fails closed when CMC_API_KEY is unset.
 * @param {{ headers?: Record<string, string | string[] | undefined> }} req
 * @returns {boolean}
 */
export function hasValidApiKey(req) {
  const expected = process.env.CMC_API_KEY;
  const provided = req.headers?.['x-cmc-api-key'];
  if (!expected || typeof provided !== 'string') return false;
  return timingSafeEqual(digest(provided), digest(expected));
}
