/**
 * Server-side checks for files uploaded through the public forms.
 * The type is read from the file's own bytes; the client's name and extension
 * are never trusted, because these files are emailed to staff.
 */
const MAX_PHOTOS_PER_GROUP = 5;
const PHOTO_KEYS = ['ExteriorPhotos', 'InteriorPhotos'];
const DOCUMENT_KEYS = ['Document1', 'Document2'];
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
const HEIF_BRANDS = new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1']);

/** @returns {string | null} file extension for an allowed type, otherwise null */
function detectExtension(bytes) {
  const ascii = (start, end) => bytes.toString('latin1', start, end);
  if (ascii(0, 5) === '%PDF-') return 'pdf';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (ascii(0, 8) === '\x89PNG\r\n\x1a\n') return 'png';
  if (ascii(0, 6) === 'GIF87a' || ascii(0, 6) === 'GIF89a') return 'gif';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'webp';
  if (ascii(4, 8) === 'ftyp') {
    const brand = ascii(8, 12);
    if (brand === 'avif') return 'avif';
    if (HEIF_BRANDS.has(brand)) return 'heic';
  }
  return null;
}

/** Returns { filename, base64 } with a safe name and true extension, or null if not allowed. */
function checkFile(filename, base64, allowPdf) {
  if (typeof filename !== 'string' || typeof base64 !== 'string') return null;
  if (!BASE64.test(base64)) return null;
  const ext = detectExtension(Buffer.from(base64.slice(0, 64), 'base64'));
  if (!ext || (ext === 'pdf' && !allowPdf)) return null;
  const stem =
    filename
      .replace(/\.[^.]*$/, '')
      .replace(/[^a-zA-Z0-9 _-]+/g, '_')
      .trim()
      .slice(0, 80) || 'upload';
  return { filename: `${stem}.${ext}`, base64 };
}

/**
 * Validate uploads for a form type and return a body holding only checked files.
 * @param {'contact' | 'credit' | 'trade-in'} type
 * @param {Record<string, any>} body
 * @returns {{ body?: Record<string, any>, error?: string }}
 */
export function checkUploads(type, body) {
  const clean = { ...body };
  for (const key of PHOTO_KEYS) delete clean[key];
  for (const key of DOCUMENT_KEYS) {
    delete clean[`${key}FileName`];
    delete clean[`${key}Base64`];
  }

  if (type === 'trade-in') {
    for (const key of PHOTO_KEYS) {
      const photos = body[key] ?? [];
      if (!Array.isArray(photos) || photos.length > MAX_PHOTOS_PER_GROUP) {
        return { error: `Please upload no more than ${MAX_PHOTOS_PER_GROUP} photos per section.` };
      }
      const checked = photos.map((p) => checkFile(p?.filename, p?.base64, false));
      if (checked.includes(null)) {
        return { error: 'Photos must be JPG, PNG, WebP, GIF or HEIC images.' };
      }
      clean[key] = checked;
    }
  }

  if (type === 'credit') {
    for (const key of DOCUMENT_KEYS) {
      const name = body[`${key}FileName`];
      const base64 = body[`${key}Base64`];
      if (!name && !base64) continue;
      const file = checkFile(name, base64, true);
      if (!file) {
        return { error: 'Documents must be PDF, JPG, PNG, WebP, GIF or HEIC files.' };
      }
      clean[`${key}FileName`] = file.filename;
      clean[`${key}Base64`] = file.base64;
    }
  }

  return { body: clean };
}
