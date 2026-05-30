import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { HttpError } from '../utils/httpError.js';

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

