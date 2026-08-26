import type { Request, Response } from 'express';
import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { EntitlementModel } from '../models/Entitlement.js';
import { paginationSchema } from '../validators/schemas.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import { HttpError } from '../utils/httpError.js';
import {
  checkSlugAvailability,
  normalizeProjectDoc,
  normalizeSlugInput,
  requireOwnedProject,
  resolveProjectSlug,
  sanitizeProjectConfigByType,
  saveProjectVersion,
} from '../services/projectService.js';
import { getEntitlementStatus } from '../services/entitlement/entitlementService.js';

async function getCurrentUserId(req: Request) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(401, 'User missing, run /auth/sync-user');
  return String(user._id);
}

export async function createProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const payload = req.body as {
    type?: 'business-card' | 'mini-site' | 'website';
    slug?: string;
    template?: string;
    projectName?: string;
    data?: Record<string, unknown>;
    title?: string;
    businessName?: string;
    businessType?: string;
    configData?: Record<string, unknown>;
    latestPreviewMeta?: Record<string, unknown>;
  };
  const projectName = payload.projectName ?? payload.businessName ?? payload.title;
  const template = payload.template ?? payload.businessType;
  const rawConfig = payload.data ?? payload.configData;
  const data = rawConfig
    ? sanitizeProjectConfigByType(rawConfig, payload.type)
    : rawConfig;
  if (!projectName || !template || !data) {
    throw new HttpError(400, 'projectName/template/data (or businessName/businessType/configData) required');
  }

  const slug = await resolveProjectSlug({
    explicitSlug: payload.slug,
    fallbackName: projectName,
  });

  const project = await ProjectModel.create({
    userId,
    type: payload.type ?? 'website',
    slug,
    template,
    projectName,
    data,
    title: payload.title ?? projectName,
    businessName: projectName,
    businessType: template,
    configData: data,
    latestPreviewMeta: payload.latestPreviewMeta,
    currentVersion: 1,
    status: 'draft',
  });

  await saveProjectVersion(String(project._id), 1, data, userId);
  res.status(201).json({ project: normalizeProjectDoc(project.toObject()) });
}

export async function updateProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const projectId = String(req.params.id);
  const project = await requireOwnedProject(projectId, userId);
  const payload = req.body as {
    type?: 'business-card' | 'mini-site' | 'website';
    slug?: string;
    template?: string;
    projectName?: string;
    data?: Record<string, unknown>;
    title?: string;
    businessName?: string;
    businessType?: string;
    configData?: Record<string, unknown>;
    latestPreviewMeta?: Record<string, unknown>;
    status?: 'draft' | 'ready';
    published?: boolean;
    paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
  };

  if (payload.type !== undefined) project.type = payload.type;
  if (payload.slug !== undefined) {
    const normalizedNew = normalizeSlugInput(payload.slug);
    const currentSlug = project.slug ? normalizeSlugInput(String(project.slug)) : '';
    if (project.paymentStatus === 'paid' && normalizedNew !== currentSlug) {
      throw new HttpError(403, 'Slug cannot be changed after payment');
    }
    project.slug = await resolveProjectSlug({
      explicitSlug: payload.slug,
      fallbackName: project.projectName ?? project.businessName ?? 'project',
      excludeProjectId: String(project._id),
    });
  }
  if (payload.template !== undefined) project.template = payload.template;
  if (payload.projectName !== undefined) project.projectName = payload.projectName;
  const configType = (payload.type ?? project.type) as 'business-card' | 'mini-site' | 'website';
  if (payload.data !== undefined) {
    const sanitized = sanitizeProjectConfigByType(payload.data, configType);
    project.data = sanitized;
    project.configData = sanitized;
  }
  if (payload.title !== undefined) project.title = payload.title;
  if (payload.businessName !== undefined) {
    project.businessName = payload.businessName;
    project.projectName = payload.businessName;
  }
  if (payload.businessType !== undefined) {
    project.businessType = payload.businessType;
    project.template = payload.businessType;
  }
  if (payload.configData !== undefined) {
    const sanitized = sanitizeProjectConfigByType(payload.configData, configType);
    project.configData = sanitized;
    project.data = sanitized;
  }
  if (payload.latestPreviewMeta !== undefined) project.latestPreviewMeta = payload.latestPreviewMeta;
  if (payload.status !== undefined) project.status = payload.status;
  if (payload.published !== undefined) project.published = payload.published;
  if (payload.paymentStatus !== undefined) project.paymentStatus = payload.paymentStatus;

  if (payload.configData || payload.data) {
    project.currentVersion += 1;
    await saveProjectVersion(
      String(project._id),
      project.currentVersion,
      payload.data
        ? sanitizeProjectConfigByType(payload.data, configType)
        : payload.configData
          ? sanitizeProjectConfigByType(payload.configData, configType)
          : project.data,
      userId,
    );
  }

  await project.save();
  res.json({ project: normalizeProjectDoc(project.toObject()) });
}

export async function getProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const projectId = String(req.params.id);
  const project = await requireOwnedProject(projectId, userId);
  const latestVersion = await ProjectVersionModel.findOne({ projectId: project._id }).sort({ version: -1 });
  res.json({ project: normalizeProjectDoc(project.toObject()), latestVersion });
}

export async function listProjects(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const { page, limit } = paginationSchema.parse(req.query);
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    ProjectModel.find({ userId }).sort({ updatedAt: -1 }).skip(skip).limit(limit),
    ProjectModel.countDocuments({ userId }),
  ]);
  res.json({
    items: items.map((item) => normalizeProjectDoc(item.toObject())),
    pagination: { page, limit, total },
  });
}

export async function deleteProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const projectId = String(req.params.id);
  await requireOwnedProject(projectId, userId);
  await ProjectModel.deleteOne({ _id: projectId });
  await ProjectVersionModel.deleteMany({ projectId });
  res.status(204).send();
}

/**
 * Checks whether a project slug is available for the authenticated user.
 *
 * @param {Request} req - Express request with slug param and optional excludeProjectId query
 * @param {Response} res - Express response
 * @returns {Promise<void>}
 */
export async function checkProjectSlug(req: Request, res: Response) {
  await getCurrentUserId(req);
  const slug = String(req.params.slug ?? '');
  const excludeProjectId =
    typeof req.query.excludeProjectId === 'string' ? req.query.excludeProjectId : undefined;
  const result = await checkSlugAvailability(slug, excludeProjectId);
  res.json(result);
}

export async function getPublicProjectBySlug(req: Request, res: Response) {
  const slug = String(req.params.slug);
  const project = await ProjectModel.findOne({
    slug,
    published: true,
    paymentStatus: 'paid',
  });
  if (!project) throw new HttpError(404, 'Published project not found');
  const entitlement = await EntitlementModel.findOne({ projectId: project._id }).sort({ validUntil: -1 });
  if (!entitlement) {
    throw new HttpError(402, 'Project entitlement missing or expired');
  }
  const entitlementStatus = getEntitlementStatus(entitlement.validUntil, entitlement.status);
  if (entitlementStatus !== entitlement.status) {
    entitlement.status = entitlementStatus as 'active' | 'expired' | 'revoked';
    await entitlement.save();
  }
  if (entitlementStatus !== 'active') {
    throw new HttpError(402, 'Project entitlement expired');
  }
  res.json({
    project: normalizeProjectDoc(project.toObject()),
    configData: project.data ?? project.configData,
  });
}

