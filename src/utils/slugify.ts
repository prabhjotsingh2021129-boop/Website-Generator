/** Route segments reserved for the main app — cannot be used as project slugs. */
export const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'api-status',
  'build',
  'contact',
  'create-project',
  'dashboard',
  'docs',
  'features',
  'help',
  'preview',
  'pricing',
  'privacy',
  'project',
  'showcase',
  'site',
  'templates',
  'terms',
  'about',
  'health',
]);

export type TSlugUnavailableReason = 'invalid' | 'reserved' | 'taken';

/**
 * Normalizes user input into a URL-safe slug (lowercase, hyphens, max 64 chars).
 *
 * @param {string} text - Raw slug or business name input
 * @returns {string} Normalized slug
 */
export function normalizeSlugInput(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/** @deprecated Use normalizeSlugInput — kept for zip builder compatibility */
export function slugify(text: string): string {
  return normalizeSlugInput(text);
}

export type TSlugFormatValidation = {
  valid: boolean;
  slug: string;
  reason?: TSlugUnavailableReason;
};

/**
 * Validates slug format and reserved-word rules (client-side, no network).
 *
 * @param {string} rawInput - Raw or normalized slug input
 * @returns {TSlugFormatValidation} Validation result
 */
export function isValidSlugFormat(rawInput: string): TSlugFormatValidation {
  const slug = normalizeSlugInput(rawInput);
  if (slug.length < 2) {
    return { valid: false, slug, reason: 'invalid' };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { valid: false, slug, reason: 'invalid' };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { valid: false, slug, reason: 'reserved' };
  }
  return { valid: true, slug };
}

/**
 * Returns a user-facing message for slug validation/availability failures.
 *
 * @param {TSlugUnavailableReason | undefined} reason - Failure reason
 * @returns {string} Error message
 */
export function getSlugErrorMessage(reason?: TSlugUnavailableReason): string {
  switch (reason) {
    case 'reserved':
      return 'This URL is reserved and cannot be used';
    case 'taken':
      return 'This URL is already taken — choose another';
    case 'invalid':
      return 'Use at least 2 characters: lowercase letters, numbers, and hyphens only';
    default:
      return 'Invalid URL';
  }
}
