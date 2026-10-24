import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { HttpError } from '../utils/httpError.js';
import { sanitizeStoredSocial, sanitizeStoredUrl } from '../utils/safeUrl.js';
import { env } from '../config/env.js';

export const PROJECT_TYPES = ['business-card', 'mini-site', 'website'] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
type ProjectConfigShape = Record<string, unknown> & { projectType?: ProjectType };

type ProjectDocLike = Record<string, unknown> & {
  type?: ProjectType;
  projectName?: string | null;
  businessName?: string | null;
  title?: string | null;
  template?: string | null;
  businessType?: string | null;
  data?: unknown;
  configData?: unknown;
  slug?: string | null;
  _id?: string | { toString(): string };
  published?: boolean;
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
};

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

export type TSlugFormatValidation = {
  valid: boolean;
  slug: string;
  reason?: TSlugUnavailableReason;
};

export type TSlugAvailability = {
  available: boolean;
  slug: string;
  reason?: TSlugUnavailableReason;
};

/**
 * Normalizes user input into a URL-safe slug (lowercase, hyphens, max 64 chars).
 *
 * @param {string} input - Raw slug or business name input
 * @returns {string} Normalized slug
 */
export function toSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

/** Alias for toSlug — used when normalizing explicit user slug input. */
export function normalizeSlugInput(input: string): string {
  return toSlug(input);
}

/**
 * Validates slug format and reserved-word rules without checking database availability.
 *
 * @param {string} rawInput - Raw or normalized slug input
 * @returns {TSlugFormatValidation} Validation result with normalized slug
 */
export function validateSlugFormat(rawInput: string): TSlugFormatValidation {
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
 * Checks whether a slug is available for assignment (format + uniqueness).
 *
 * @param {string} rawInput - Raw slug input
 * @param {string} [excludeProjectId] - Project ID to exclude (for updates)
 * @returns {Promise<TSlugAvailability>} Availability result
 */
export async function checkSlugAvailability(
  rawInput: string,
  excludeProjectId?: string,
): Promise<TSlugAvailability> {
  const format = validateSlugFormat(rawInput);
  if (!format.valid) {
    return { available: false, slug: format.slug, reason: format.reason };
  }

  const existing = await ProjectModel.findOne({
    slug: format.slug,
    ...(excludeProjectId ? { _id: { $ne: excludeProjectId } } : {}),
  }).select('_id');

  if (existing) {
    return { available: false, slug: format.slug, reason: 'taken' };
  }

  return { available: true, slug: format.slug };
}

/**
 * Resolves slug for create/update: exact user slug (409 if taken) or auto-generated unique slug.
 *
 * @param {object} params - Resolution parameters
 * @param {string | undefined} params.explicitSlug - User-provided slug (strict mode)
 * @param {string} params.fallbackName - Name used for auto-generation when slug omitted
 * @param {string} [params.excludeProjectId] - Project ID to exclude from uniqueness check
 * @returns {Promise<string>} Resolved slug
 * @throws {HttpError} 409 when explicit slug is unavailable
 */
export async function resolveProjectSlug({
  explicitSlug,
  fallbackName,
  excludeProjectId,
}: {
  explicitSlug?: string;
  fallbackName: string;
  excludeProjectId?: string;
}): Promise<string> {
  if (explicitSlug !== undefined && explicitSlug.trim() !== '') {
    const availability = await checkSlugAvailability(explicitSlug, excludeProjectId);
    if (!availability.available) {
      const message =
        availability.reason === 'reserved'
          ? 'This URL is reserved and cannot be used'
          : availability.reason === 'taken'
            ? 'This URL is already taken — choose another'
            : 'Invalid URL — use lowercase letters, numbers, and hyphens only';
      throw new HttpError(409, message);
    }
    return availability.slug;
  }

  return createUniqueProjectSlug(toSlug(fallbackName));
}

export async function createUniqueProjectSlug(
  baseInput: string,
  excludeProjectId?: string,
): Promise<string> {
  const base = toSlug(baseInput) || 'project';
  let candidate = base;
  let attempt = 1;

  while (true) {
    const existing = await ProjectModel.findOne({
      slug: candidate,
      ...(excludeProjectId ? { _id: { $ne: excludeProjectId } } : {}),
    }).select('_id');
    if (!existing) return candidate;
    attempt += 1;
    candidate = `${base}-${attempt}`.slice(0, 64);
  }
}

export function normalizeProjectDoc(project: ProjectDocLike) {
  const type: ProjectType = project.type ?? 'website';
  const projectName =
    project.projectName ?? project.businessName ?? project.title ?? 'Untitled project';
  const template = project.template ?? project.businessType ?? 'default';
  const data = project.data ?? project.configData ?? {};
  const slug = project.slug ?? toSlug(projectName);

  return {
    ...project,
    type,
    projectName,
    template,
    data,
    slug,
    title: project.title ?? projectName,
    businessName: project.businessName ?? projectName,
    businessType: project.businessType ?? template,
    configData: project.configData ?? data,
    liveUrl:
      project.published && project.paymentStatus === 'paid'
        ? buildPublicProjectUrl(String(project.slug ?? project._id ?? slug))
        : null,
  };
}

export function sanitizeProjectConfigByType(
  config: Record<string, unknown>,
  explicitType?: ProjectType,
): ProjectConfigShape {
  const inferredType = (explicitType ?? config.projectType ?? 'website') as ProjectType;
  const normalized: ProjectConfigShape = {
    ...config,
    projectType: inferredType,
  };

  // Customer-supplied links end up as href/iframe targets on a page served from our
  // own origin, so script-bearing schemes are neutralised here rather than trusted from
  // the client. Only dangerous values change; empty, absent and relative values are
  // left exactly as they were so an ordinary save never loses stored data.
  if ('googleMapsLink' in normalized) {
    normalized.googleMapsLink = sanitizeStoredUrl(normalized.googleMapsLink);
  }
  if ('mapEmbedUrl' in normalized) {
    normalized.mapEmbedUrl = sanitizeStoredUrl(normalized.mapEmbedUrl);
  }
  if ('social' in normalized) {
    normalized.social = sanitizeStoredSocial(normalized.social);
  }

  if (inferredType === 'business-card') {
    const {
      businessType,
      businessName,
      ownerName,
      tagline,
      phone,
      whatsapp,
      email,
      address,
      city,
      state,
      pincode,
      mapEmbedUrl,
      googleMapsLink,
      about,
      social,
      logoUrl,
      heroImageUrl,
      primaryColor,
      secondaryColor,
      showPrabhjotCredit,
      templateMeta,
    } = normalized;
    return {
      projectType: inferredType,
      businessType,
      businessName,
      ownerName,
      tagline,
      phone,
      whatsapp,
      email,
      address,
      city,
      state,
      pincode,
      mapEmbedUrl,
      googleMapsLink,
      about,
      social,
      logoUrl,
      heroImageUrl,
      primaryColor,
      secondaryColor,
      showPrabhjotCredit,
      templateMeta,
    };
  }

  if (inferredType === 'mini-site') {
    const { timings: _timings, ...rest } = normalized;
    return rest;
  }

  return normalized;
}

export function buildPublicProjectUrl(slugOrId: string): string {
  const base = env.primaryFrontendUrl.replace(/\/+$/, '');
  return `${base}/site/${slugOrId}`;
}

export async function requireOwnedProject(projectId: string, userId: string) {
  const project = await ProjectModel.findById(projectId);
  if (!project) throw new HttpError(404, 'Project not found');
  if (String(project.userId) !== userId) throw new HttpError(403, 'Forbidden');
  return project;
}

export async function saveProjectVersion(
  projectId: string,
  version: number,
  configSnapshot: unknown,
  userId: string,
) {
  return ProjectVersionModel.create({
    projectId,
    version,
    configSnapshot,
    createdByUserId: userId,
  });
}
