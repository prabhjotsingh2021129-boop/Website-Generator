import crypto from 'crypto';
import { env } from '../../config/env.js';

export function createPreviewToken(): string {
  return crypto.randomBytes(16).toString('hex');
}

export function buildPreviewUrl(businessType: string, token: string): string {
  const base = env.primaryFrontendUrl.replace(/\/$/, '');
  return `${base}/preview/${businessType}?t=${token}`;
}
