import crypto from 'crypto';
import { env } from '../../config/env.js';

export function createPreviewToken(): string {
  return crypto.randomBytes(16).toString('hex');
}

export function buildPreviewUrl(
  businessType: string,
  token: string,
  projectType?: string,
  templateId?: string,
): string {
  const base = env.primaryFrontendUrl.replace(/\/$/, '');
  const projectTypeQuery = projectType ? `&projectType=${encodeURIComponent(projectType)}` : '';
  const templateQuery = templateId ? `&templateId=${encodeURIComponent(templateId)}` : '';
  return `${base}/preview/${businessType}?t=${token}${projectTypeQuery}${templateQuery}`;
}

export function buildPayAndPublishUrl(
  businessType: string,
  token: string,
  projectType?: string,
  templateId?: string,
): string {
  const base = env.primaryFrontendUrl.replace(/\/$/, '');
  const projectTypeQuery = projectType ? `&projectType=${encodeURIComponent(projectType)}` : '';
  const templateQuery = templateId ? `&templateId=${encodeURIComponent(templateId)}` : '';
  return `${base}/build/${businessType}?chatPreview=${token}${projectTypeQuery}${templateQuery}`;
}
