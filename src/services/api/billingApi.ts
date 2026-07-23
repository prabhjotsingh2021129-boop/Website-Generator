import { apiClient } from './client';
import type { SiteConfig } from '@/types/siteConfig';
import type { ProjectRecord, ProjectType } from '@/types/project';

export type ProjectSummary = ProjectRecord;

export interface EntitlementInfo {
  status: 'active' | 'expired' | 'revoked';
  validUntil: string;
  daysLeft: number;
  canDownload: boolean;
}

type DashboardProjectApiItem = Record<string, unknown> & {
  id?: string;
  title?: string;
  projectName?: string;
  businessName?: string;
  projectType?: ProjectType;
  type?: ProjectType;
  template?: string;
  businessType?: string;
  slug?: string;
  updatedAt?: string;
  entitlement?: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
};

export async function syncUser() {
  const { data } = await apiClient.post('/auth/sync-user');
  return data;
}

export async function createProjectFromConfig(config: SiteConfig) {
  const { data } = await apiClient.post('/projects', {
    type: config.projectType ?? 'website',
    template: config.businessType,
    projectName: config.businessName,
    data: config,
    latestPreviewMeta: {
      city: config.city,
      primaryColor: config.primaryColor,
    },
    // compatibility fields
    title: config.businessName,
    businessName: config.businessName,
    businessType: config.businessType,
    configData: config,
  });
  return data.project as ProjectSummary;
}

export async function updateProjectFromConfig(projectId: string, config: SiteConfig) {
  const { data } = await apiClient.put(`/projects/${projectId}`, {
    type: config.projectType ?? 'website',
    template: config.businessType,
    projectName: config.businessName,
    data: config,
    latestPreviewMeta: {
      city: config.city,
      primaryColor: config.primaryColor,
    },
    status: 'ready',
    title: config.businessName,
    businessName: config.businessName,
    businessType: config.businessType,
    configData: config,
  });
  return data.project as ProjectSummary;
}

export async function getProjectById(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}`);
  return data.project as ProjectSummary & { configData: SiteConfig; data: SiteConfig };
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
  const { data } = await apiClient.post(`/projects/${projectId}/download`);
  return data;
}

export async function getDownloadUrl(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}/download`);
  return data as { url: string };
}

export async function publishProject(projectId: string) {
  const { data } = await apiClient.post(`/projects/${projectId}/publish`);
  return data as { ok: boolean; route: string };
}

export async function renewProject(projectId: string) {
  const { data } = await apiClient.post(`/projects/${projectId}/renew`);
  return data as { ok: boolean; action: string };
}

export async function deleteProject(projectId: string) {
  await apiClient.delete(`/projects/${projectId}`);
}

export async function getMyProjects() {
  const normalizeItems = (items: DashboardProjectApiItem[] = []) =>
    items.map((item) => ({
      id: item.id ?? '',
      title: item.title ?? item.projectName ?? item.businessName ?? 'Untitled Project',
      projectName: item.projectName ?? item.businessName ?? item.title ?? 'Untitled Project',
      projectType: (item.projectType ?? item.type ?? 'website') as ProjectType,
      template: item.template ?? item.businessType ?? 'salon',
      slug: item.slug,
      businessName: item.businessName ?? item.projectName ?? item.title ?? 'Untitled Project',
      businessType: item.businessType ?? item.template ?? 'salon',
      updatedAt: item.updatedAt ?? new Date(0).toISOString(),
      entitlement: item.entitlement ?? { status: 'expired', validUntil: null, daysLeft: 0 },
    })) as Array<{
      id: string;
      title: string;
      projectName: string;
      projectType: ProjectType;
      template: string;
      slug?: string;
      businessName: string;
      businessType: string;
      updatedAt: string;
      entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
    }>;

  try {
    const { data } = await apiClient.get('/dashboard/my-projects');
    return normalizeItems(data.items);
  } catch {
    // Backward compatibility with older backend deployments
    const { data } = await apiClient.get('/dashboard/my-websites');
    return normalizeItems(data.items);
  }
}

export const getMyWebsites = getMyProjects;

export type DashboardProjectItem = {
    id: string;
    title: string;
    projectName: string;
    projectType: ProjectType;
    template: string;
    slug?: string;
    businessName: string;
    businessType: string;
    updatedAt: string;
    entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
  };

