/**
 * URL guards for customer-supplied links.
 *
 * Published projects render on the platform's own origin, so a `javascript:` or
 * `data:` URL stored in a project config becomes stored XSS against that origin.
 * `new URL()` parses `javascript:alert(1)` without complaint — and so does Zod's
 * `.url()` — which is why the protocol has to be checked explicitly.
 *
 * Two different jobs, deliberately separated:
 *  - Storage (`sanitizeStoredUrl`) must never destroy data. It only neutralises values
 *    that are actually dangerous and leaves '', null, undefined and relative paths alone.
 *  - Rendering (`safeLinkUrl` / `safeEmbedUrl`) decides what is safe to put in an
 *    href or iframe right now, and covers configs saved before these guards existed.
 *
 * The backend keeps a matching copy at backend/src/utils/safeUrl.ts.
 */

/** Schemes that execute script or carry inline documents when navigated to. */
const DANGEROUS_PROTOCOLS = new Set([
  'javascript:',
  'data:',
  'vbscript:',
  'file:',
  'blob:',
]);

/**
 * Resolves a value against a base so relative and scheme-relative inputs are judged
 * on the protocol they would actually navigate to. WHATWG parsing already strips the
 * embedded tabs and newlines that `java\tscript:` tricks rely on.
 */
function effectiveProtocol(value: string): string | null {
  try {
    return new URL(value, 'https://url-guard.invalid').protocol;
  } catch {
    return null;
  }
}

/** True only for values that would navigate to a script-bearing scheme. */
export function isDangerousUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed === '') return false;
  const protocol = effectiveProtocol(trimmed);
  // An unparsable string cannot navigate anywhere, so it is left for the caller.
  return protocol !== null && DANGEROUS_PROTOCOLS.has(protocol);
}

/**
 * Neutralises a stored link without discarding anything else.
 *
 * A dangerous value collapses to '' rather than undefined so the field keeps its
 * string type through Mongoose's Mixed storage and the form round-trip.
 */
export function sanitizeStoredUrl(value: unknown): unknown {
  return isDangerousUrl(value) ? '' : value;
}

/** Applies {@link sanitizeStoredUrl} to each entry, preserving the object's shape. */
export function sanitizeStoredSocial(value: unknown): unknown {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const entries = Object.entries(value as Record<string, unknown>);
  return Object.fromEntries(entries.map(([key, raw]) => [key, sanitizeStoredUrl(raw)]));
}

/** The value to use in an href, or undefined when there is nothing safe to link to. */
export function safeLinkUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (trimmed === '' || isDangerousUrl(trimmed)) return undefined;
  return trimmed;
}

/**
 * The value to use as an iframe src.
 *
 * Embeds must be absolute https: a relative src would frame this site inside itself,
 * and http would be blocked as mixed content anyway.
 */
export function safeEmbedUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (trimmed === '' || isDangerousUrl(trimmed)) return undefined;
  try {
    return new URL(trimmed).protocol === 'https:' ? trimmed : undefined;
  } catch {
    return undefined;
  }
}
