import { apiClient } from './client';
import type { SiteConfig } from '@/types/siteConfig';

export interface ProjectSummary {
  _id: string;
  businessName: string;
  businessType: string;
  title?: string;
  updatedAt: string;
  userId: string;
}

export interface EntitlementInfo {
  status: 'active' | 'expired' | 'revoked';
  validUntil: string;
  daysLeft: number;
  canDownload: boolean;
}

export async function syncUser() {
  const { data } = await apiClient.post('/auth/sync-user');
  return data;
}

export async function createProjectFromConfig(config: SiteConfig) {
  const { data } = await apiClient.post('/projects', {
    title: config.businessName,
    businessName: config.businessName,
    businessType: config.businessType,
    configData: config,
    latestPreviewMeta: {
      city: config.city,
      primaryColor: config.primaryColor,
    },
  });
  return data.project as ProjectSummary;
}

export async function updateProjectFromConfig(projectId: string, config: SiteConfig) {
  const { data } = await apiClient.put(`/projects/${projectId}`, {
    title: config.businessName,
    businessName: config.businessName,
    businessType: config.businessType,
    configData: config,
    latestPreviewMeta: {
      city: config.city,
      primaryColor: config.primaryColor,
    },
    status: 'ready',
  });
  return data.project as ProjectSummary;
}

export async function getProjectById(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}`);
  return data.project as ProjectSummary & { configData: SiteConfig };
}

export async function createCheckoutOrder(projectId: string) {
  const { data } = await apiClient.post('/checkout/create-order', { projectId });
  return data as {
    order: { _id: string };
    razorpay: { keyId: string; orderId: string; amount: number; currency: string };
  };
}

export async function verifyClientPayment(payload: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  const { data } = await apiClient.post('/payments/verify-client', payload);
  return data;
}

export async function getEntitlement(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}/entitlement`);
  return data.entitlement as EntitlementInfo | null;
}

export async function generateZip(projectId: string) {
  const { data } = await apiClient.post(`/projects/${projectId}/generate-zip`);
  return data;
}

export async function getDownloadUrl(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}/download`);
  return data as { url: string };
}

export async function getMyWebsites() {
  const { data } = await apiClient.get('/dashboard/my-websites');
  return data.items as Array<{
    id: string;
    title: string;
    businessName: string;
    businessType: string;
    updatedAt: string;
    entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
  }>;
}

