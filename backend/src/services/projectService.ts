import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { HttpError } from '../utils/httpError.js';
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

export function toSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export async function createUniqueProjectSlug(baseInput: string, excludeProjectId?: string): Promise<string> {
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
  const projectName = project.projectName ?? project.businessName ?? project.title ?? 'Untitled project';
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

export async function saveProjectVersion(projectId: string, version: number, configSnapshot: unknown, userId: string) {
  return ProjectVersionModel.create({
    projectId,
    version,
    configSnapshot,
    createdByUserId: userId,
  });
}

export async function latestProjectVersion(projectId: string) {
  return ProjectVersionModel.findOne({ projectId }).sort({ version: -1 });
}

