import type { Request, Response } from 'express';
import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { paginationSchema } from '../validators/schemas.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import { HttpError } from '../utils/httpError.js';
import { requireOwnedProject, saveProjectVersion } from '../services/projectService.js';

async function getCurrentUserId(req: Request) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(401, 'User missing, run /auth/sync-user');
  return String(user._id);
}

export async function createProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const payload = req.body as {
    title?: string;
    businessName: string;
    businessType: string;
    configData: Record<string, unknown>;
    latestPreviewMeta?: Record<string, unknown>;
  };

  const project = await ProjectModel.create({
    userId,
    title: payload.title ?? payload.businessName,
    businessName: payload.businessName,
    businessType: payload.businessType,
    configData: payload.configData,
    latestPreviewMeta: payload.latestPreviewMeta,
    currentVersion: 1,
    status: 'draft',
  });

  await saveProjectVersion(String(project._id), 1, payload.configData, userId);
  res.status(201).json({ project });
}

export async function updateProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const projectId = String(req.params.id);
  const project = await requireOwnedProject(projectId, userId);
  const payload = req.body as {
    title?: string;
    businessName?: string;
    businessType?: string;
    configData?: Record<string, unknown>;
    latestPreviewMeta?: Record<string, unknown>;
    status?: 'draft' | 'ready';
  };

  if (payload.title !== undefined) project.title = payload.title;
  if (payload.businessName !== undefined) project.businessName = payload.businessName;
  if (payload.businessType !== undefined) project.businessType = payload.businessType;
  if (payload.configData !== undefined) project.configData = payload.configData;
  if (payload.latestPreviewMeta !== undefined) project.latestPreviewMeta = payload.latestPreviewMeta;
  if (payload.status !== undefined) project.status = payload.status;

  if (payload.configData) {
    project.currentVersion += 1;
    await saveProjectVersion(String(project._id), project.currentVersion, payload.configData, userId);
  }

  await project.save();
  res.json({ project });
}

export async function getProject(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const projectId = String(req.params.id);
  const project = await requireOwnedProject(projectId, userId);
  const latestVersion = await ProjectVersionModel.findOne({ projectId: project._id }).sort({ version: -1 });
  res.json({ project, latestVersion });
}

export async function listProjects(req: Request, res: Response) {
  const userId = await getCurrentUserId(req);
  const { page, limit } = paginationSchema.parse(req.query);
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    ProjectModel.find({ userId }).sort({ updatedAt: -1 }).skip(skip).limit(limit),
    ProjectModel.countDocuments({ userId }),
  ]);
  res.json({ items, pagination: { page, limit, total } });
}

