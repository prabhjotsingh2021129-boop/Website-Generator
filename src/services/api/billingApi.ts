import { apiClient } from './client';
import type { SiteConfig } from '@/types/siteConfig';
import type { PaymentStatus, ProjectRecord, ProjectStatus, ProjectType } from '@/types/project';
import { sanitizeProjectConfigByType } from '@/services/projectConfigSanitizer';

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
  status?: ProjectStatus;
  paymentStatus?: PaymentStatus;
  template?: string;
  businessType?: string;
  slug?: string;
  updatedAt?: string;
  published?: boolean;
  liveUrl?: string | null;
  manualPaymentReview?: {
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
    reviewedAt?: string | null;
    rejectionReason?: string | null;
  } | null;
  entitlement?: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
};

export async function syncUser() {
  const { data } = await apiClient.post('/auth/sync-user');
  return data;
}

export async function checkProjectSlug(slug: string, excludeProjectId?: string) {
  const params = excludeProjectId ? { excludeProjectId } : undefined;
  const { data } = await apiClient.get(`/projects/check-slug/${encodeURIComponent(slug)}`, { params });
  return data as {
    available: boolean;
    slug: string;
    reason?: 'invalid' | 'reserved' | 'taken';
  };
}

export async function createProjectFromConfig(config: SiteConfig, slug?: string) {
  const sanitized = sanitizeProjectConfigByType(config);
  const { data } = await apiClient.post('/projects', {
    type: sanitized.projectType ?? 'website',
    template: sanitized.businessType,
    projectName: sanitized.businessName,
    data: sanitized,
    slug,
    latestPreviewMeta: {
      city: sanitized.city,
      primaryColor: sanitized.primaryColor,
    },
    // compatibility fields
    title: sanitized.businessName,
    businessName: sanitized.businessName,
    businessType: sanitized.businessType,
    configData: sanitized,
  });
  return data.project as ProjectSummary;
}

export async function updateProjectFromConfig(projectId: string, config: SiteConfig, slug?: string) {
  const sanitized = sanitizeProjectConfigByType(config);
  const { data } = await apiClient.put(`/projects/${projectId}`, {
    type: sanitized.projectType ?? 'website',
    template: sanitized.businessType,
    projectName: sanitized.businessName,
    data: sanitized,
    slug,
    latestPreviewMeta: {
      city: sanitized.city,
      primaryColor: sanitized.primaryColor,
    },
    status: 'ready',
    title: sanitized.businessName,
    businessName: sanitized.businessName,
    businessType: sanitized.businessType,
    configData: sanitized,
  });
  return data.project as ProjectSummary;
}

export async function saveProjectDraftFromConfig(projectId: string, config: SiteConfig, slug?: string) {
  const sanitized = sanitizeProjectConfigByType(config);
  const { data } = await apiClient.put(`/projects/${projectId}`, {
    type: sanitized.projectType ?? 'website',
    template: sanitized.businessType,
    projectName: sanitized.businessName,
    data: sanitized,
    slug,
    latestPreviewMeta: {
      city: sanitized.city,
      primaryColor: sanitized.primaryColor,
    },
    status: 'draft',
    published: false,
    title: sanitized.businessName,
    businessName: sanitized.businessName,
    businessType: sanitized.businessType,
    configData: sanitized,
  });
  return data.project as ProjectSummary;
}

export async function getProjectById(projectId: string) {
  const { data } = await apiClient.get(`/projects/${projectId}`);
  return data.project as ProjectSummary & { configData: SiteConfig; data: SiteConfig };
}

export async function createCheckoutOrder(projectId: string, durationYears: 1 | 2 | 5) {
  const { data } = await apiClient.post('/checkout/create-order', { projectId, durationYears });
  return data as {
    order: { _id: string };
    razorpay: { keyId: string; orderId: string; amount: number; currency: string };
    plan: {
      projectType: ProjectType;
      durationYears: 1 | 2 | 5;
      amount: number;
      currency: string;
    };
  };
}

export async function getCheckoutQuote(projectId: string, durationYears: 1 | 2 | 5) {
  const { data } = await apiClient.get('/checkout/quote', {
    params: { projectId, durationYears },
  });
  return data as {
    projectId: string;
    projectType: ProjectType;
    durationYears: 1 | 2 | 5;
    amount: number;
    currency: string;
  };
}

export type ManualPaymentConfig = {
  enabled: boolean;
  upiId: string;
  qrImageUrl: string;
};

export type ManualPaymentSubmissionItem = {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  amountInr: number;
  currency: string;
  durationYears: 1 | 2 | 5;
  utr: string;
  screenshotUrl: string;
  createdAt: string;
  updatedAt: string;
  adminReview?: {
    reviewedByUserId?: string;
    reviewedAt?: string;
    note?: string;
    rejectionReason?: string;
  } | null;
  approvalSnapshot?: {
    approvedAmountInr?: number;
    approvedDurationYears?: 1 | 2 | 5;
    orderId?: string;
    paymentId?: string;
    entitlementId?: string;
    liveUrl?: string;
  } | null;
  project?: {
    id: string;
    projectName: string;
    type: ProjectType;
    slug: string | null;
  } | null;
  user?: {
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    firebaseUid: string;
  } | null;
};

export async function getManualPaymentConfig() {
  const { data } = await apiClient.get('/payments/manual/config');
  return data as ManualPaymentConfig;
}

export async function submitManualPayment(payload: {
  projectId: string;
  durationYears: 1 | 2 | 5;
  utr?: string;
  screenshotUrl: string;
}) {
  const { data } = await apiClient.post('/payments/manual/submit', payload);
  return data as {
    ok: boolean;
    submission: {
      id: string;
      status: 'pending';
      projectId: string;
      amountInr: number;
      durationYears: 1 | 2 | 5;
      utr: string;
      createdAt: string;
    };
  };
}

export async function getAdminManualPayments(
  status: 'pending' | 'approved' | 'rejected' = 'pending',
) {
  const { data } = await apiClient.get('/admin/manual-payments', { params: { status } });
  return data as { items: ManualPaymentSubmissionItem[] };
}

export async function reviewAdminManualPayment(
  submissionId: string,
  payload: {
    decision: 'approved' | 'rejected';
    note?: string;
    rejectionReason?: string;
  },
) {
  const { data } = await apiClient.post(`/admin/manual-payments/${submissionId}/review`, payload);
  return data as {
    ok: boolean;
    status: 'approved' | 'rejected';
    project?: { id: string; projectName: string; liveUrl: string };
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
  return data as { ok: boolean; route: string; liveUrl: string };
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
      status: (item.status ?? 'draft') as ProjectStatus,
      paymentStatus: (item.paymentStatus ?? 'pending') as PaymentStatus,
      template: item.template ?? item.businessType ?? 'salon',
      slug: item.slug,
      businessName: item.businessName ?? item.projectName ?? item.title ?? 'Untitled Project',
      businessType: item.businessType ?? item.template ?? 'salon',
      updatedAt: item.updatedAt ?? new Date(0).toISOString(),
      published: Boolean(item.published),
      liveUrl: typeof item.liveUrl === 'string' ? item.liveUrl : null,
      manualPaymentReview:
        item.manualPaymentReview && typeof item.manualPaymentReview === 'object'
          ? (item.manualPaymentReview as {
              status: 'pending' | 'approved' | 'rejected';
              createdAt: string;
              reviewedAt?: string | null;
              rejectionReason?: string | null;
            })
          : null,
      entitlement: item.entitlement ?? { status: 'expired', validUntil: null, daysLeft: 0 },
    })) as Array<{
      id: string;
      title: string;
      projectName: string;
      projectType: ProjectType;
      status: ProjectStatus;
      paymentStatus: PaymentStatus;
      template: string;
      slug?: string;
      businessName: string;
      businessType: string;
      updatedAt: string;
      published: boolean;
      liveUrl: string | null;
      manualPaymentReview: {
        status: 'pending' | 'approved' | 'rejected';
        createdAt: string;
        reviewedAt?: string | null;
        rejectionReason?: string | null;
      } | null;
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
  status: ProjectStatus;
  paymentStatus: PaymentStatus;
  template: string;
  slug?: string;
  businessName: string;
  businessType: string;
  updatedAt: string;
  published: boolean;
  liveUrl: string | null;
  manualPaymentReview: {
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
    reviewedAt?: string | null;
    rejectionReason?: string | null;
  } | null;
  entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
};

export async function getPublicProjectBySlug(slug: string) {
  const { data } = await apiClient.get(`/public/projects/${encodeURIComponent(slug)}`);
  return data as {
    project: ProjectSummary & { liveUrl?: string | null };
    configData: SiteConfig;
  };
}

export type AdminProjectRow = {
  id: string;
  projectName: string;
  type: ProjectType;
  template: string;
  paymentStatus: PaymentStatus;
  published: boolean;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  slug?: string;
  liveUrl?: string | null;
  entitlement?: {
    status: 'active' | 'expired' | 'revoked' | 'unpaid';
    validFrom: string | null;
    validUntil: string | null;
    daysLeft: number;
    durationYears?: number | null;
  } | null;
  paymentInfo?: {
    amount: number;
    currency: string;
    razorpayOrderId?: string | null;
    razorpayPaymentId?: string | null;
    paidAt?: string | null;
    durationYears?: number | null;
  } | null;
};

export type AdminProjectDetail = ProjectSummary & {
  id: string;
  data?: SiteConfig | Record<string, unknown>;
  configData?: SiteConfig | Record<string, unknown>;
};

export type AdminUserProjectsRow = {
  id: string;
  firebaseUid: string;
  email: string | null;
  phone: string | null;
  name: string | null;
  createdAt?: string | null;
  lastLoginAt: string | null;
  totalSpent: number;
  projectCount: number;
  paymentSummary: Record<PaymentStatus, number>;
  projects: AdminProjectRow[];
};

export type AdminUsersProjectsResponse = {
  items: AdminUserProjectsRow[];
  totals: {
    users: number;
    projects: number;
    paidProjects: number;
    totalRevenue: number;
    activeSubscriptions: number;
  };
};

export async function getAdminUsersProjects() {
  const { data } = await apiClient.get('/admin/users-projects');
  return data as AdminUsersProjectsResponse;
}

export type AdminPricingMatrixInr = Record<ProjectType, Record<1 | 2 | 5, number>>;

export async function getPublicPricingMatrix() {
  const { data } = await apiClient.get('/pricing/matrix');
  return data as { matrixInr: AdminPricingMatrixInr };
}

export async function getAdminPricing() {
  const { data } = await apiClient.get('/admin/pricing');
  return data as { matrixInr: AdminPricingMatrixInr };
}

export async function updateAdminPricing(matrixInr: AdminPricingMatrixInr) {
  const { data } = await apiClient.put('/admin/pricing', { matrixInr });
  return data as { ok: boolean; matrixInr: AdminPricingMatrixInr };
}

export async function adminUnpublishProject(projectId: string) {
  const { data } = await apiClient.post(`/admin/projects/${projectId}/unpublish`);
  return data as { ok: boolean; project: AdminProjectRow };
}

export async function adminUpdateProject(
  projectId: string,
  payload: {
    projectName?: string;
    businessName?: string;
    title?: string;
    type?: ProjectType;
    template?: string;
    businessType?: string;
    slug?: string;
    status?: ProjectStatus;
    paymentStatus?: PaymentStatus;
    published?: boolean;
    data?: SiteConfig | Record<string, unknown>;
    configData?: SiteConfig | Record<string, unknown>;
  },
) {
  const { data } = await apiClient.patch(`/admin/projects/${projectId}`, payload);
  return data as { ok: boolean; project: AdminProjectRow };
}

export async function getAdminProject(projectId: string) {
  const { data } = await apiClient.get(`/admin/projects/${projectId}`);
  return data as { project: AdminProjectDetail };
}

