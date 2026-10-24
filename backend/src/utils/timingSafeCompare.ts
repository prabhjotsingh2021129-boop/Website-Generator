import crypto from 'crypto';

/**
 * Compares two secrets without leaking their contents through comparison timing.
 *
 * `crypto.timingSafeEqual` throws when the buffers differ in length, so the length
 * check is done first and reported as a plain mismatch.
 *
 * @param {string | undefined | null} actual - Value supplied by the caller
 * @param {string | undefined | null} expected - Configured value to match against
 * @returns {boolean} True only when both values are present and identical
 */
export function timingSafeEqualString(
  actual: string | undefined | null,
  expected: string | undefined | null,
): boolean {
  if (typeof actual !== 'string' || typeof expected !== 'string') return false;
  if (actual.length === 0 || expected.length === 0) return false;
  const a = Buffer.from(actual, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
