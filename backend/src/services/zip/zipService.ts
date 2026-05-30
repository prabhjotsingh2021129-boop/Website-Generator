import crypto from 'crypto';
import dayjs from 'dayjs';
import { ProjectVersionModel } from '../../models/ProjectVersion.js';

const TOKEN_SECRET = 'localbiz-temp-download-secret';

function signToken(payload: string) {
  return crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('hex');
}

export async function upsertLatestZipVersion({
  projectId,
  userId,
  version,
  configData,
}: {
  projectId: string;
  userId: string;
  version: number;
  configData: unknown;
}) {
  const zipStorageKey = `local/${projectId}/v${version}.zip`;
  const zipUrl = `/api/v1/projects/${projectId}/download`;
  return ProjectVersionModel.findOneAndUpdate(
    { projectId, version },
    { projectId, version, configSnapshot: configData, zipStorageKey, zipUrl, createdByUserId: userId },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
}

export function createTemporaryDownloadTicket(projectId: string, userId: string) {
  const expiresAt = dayjs().add(5, 'minute').toISOString();
  const payload = `${projectId}:${userId}:${expiresAt}`;
  return {
    token: signToken(payload),
    expiresAt,
  };
}

