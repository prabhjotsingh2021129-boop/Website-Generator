import type { Request, Response } from 'express';
import { Types } from 'mongoose';
import { UserModel } from '../models/User.js';
import { ProjectModel } from '../models/Project.js';
import { OrderModel } from '../models/Order.js';
import { PaymentModel } from '../models/Payment.js';
import { EntitlementModel } from '../models/Entitlement.js';
import { HttpError } from '../utils/httpError.js';
import {
  buildPublicProjectUrl,
  createUniqueProjectSlug,
  normalizeProjectDoc,
  sanitizeProjectConfigByType,
  type ProjectType,
} from '../services/projectService.js';
import {
  getDurationYearsFromOrderLike,
  getProjectPlanPriceMatrixInr,
  setProjectPlanPriceMatrixInr,
  type PriceMatrixInr,
} from '../services/payments/pricingService.js';

type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
type OrderStatus = 'created' | 'paid' | 'failed' | 'refunded';
type ProjectStatus = 'draft' | 'ready';

type AdminProjectRow = {
  id: string;
  projectName: string;
  type: 'business-card' | 'mini-site' | 'website';
  template: string;
  paymentStatus: PaymentStatus;
  published: boolean;
  status: 'draft' | 'ready';
  createdAt: Date;
  updatedAt: Date;
  slug?: string;
  liveUrl?: string | null;
  entitlement?: {
    status: 'active' | 'expired' | 'revoked' | 'unpaid';
    validFrom: Date | null;
    validUntil: Date | null;
    daysLeft: number;
    durationYears?: number | null;
  } | null;
  paymentInfo?: {
    amount: number;
    currency: string;
    razorpayOrderId?: string | null;
    razorpayPaymentId?: string | null;
    paidAt?: Date | null;
    durationYears?: number | null;
  } | null;
};

type AdminUserRow = {
  id: string;
  firebaseUid: string;
  email: string | null;
  phone: string | null;
  name: string | null;
  createdAt?: Date | null;
  lastLoginAt: Date | null;
  totalSpent: number;
  projectCount: number;
  paymentSummary: Record<PaymentStatus, number>;
  projects: AdminProjectRow[];
};

type EnrichmentMaps = {
  latestOrderByProjectId: Map<string, Record<string, unknown>>;
  latestPaymentByProjectId: Map<string, Record<string, unknown>>;
  latestEntitlementByProjectId: Map<string, Record<string, unknown>>;
};

function toObjectIdString(value: unknown): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return String(value);
}

function computeDaysLeft(validUntil: Date | null): number {
  if (!validUntil) return 0;
  const diffMs = validUntil.getTime() - Date.now();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

function orderStatusToPaymentStatus(status?: string): PaymentStatus {
  if (status === 'paid' || status === 'failed' || status === 'refunded') return status;
  return 'pending';
}

function toAdminProjectRow(
  project: Record<string, unknown>,
  enrichment?: EnrichmentMaps,
): AdminProjectRow {
  const projectId = toObjectIdString(project._id);
  const slug = project.slug as string | undefined;
  const latestOrder = enrichment?.latestOrderByProjectId.get(projectId);
  const latestPayment = enrichment?.latestPaymentByProjectId.get(projectId);
  const latestEntitlement = enrichment?.latestEntitlementByProjectId.get(projectId);
  const durationYears = latestOrder ? getDurationYearsFromOrderLike(latestOrder) : null;

  const entitlementStatus = (latestEntitlement?.status as 'active' | 'expired' | 'revoked' | undefined) ?? null;
  const validFrom = (latestEntitlement?.validFrom as Date | undefined) ?? null;
  const validUntil = (latestEntitlement?.validUntil as Date | undefined) ?? null;
  const resolvedEntitlementStatus =
    entitlementStatus ??
    (((project.paymentStatus as PaymentStatus | undefined) ?? 'pending') === 'paid' ? 'expired' : 'unpaid');
  const liveUrl =
    (project.liveUrl as string | undefined) ??
    ((((project.paymentStatus as PaymentStatus | undefined) ?? 'pending') === 'paid' &&
      Boolean(project.published))
      ? buildPublicProjectUrl(slug || projectId)
      : null);

  return {
    id: projectId,
    projectName:
      (project.projectName as string | undefined) ??
      (project.businessName as string | undefined) ??
      (project.title as string | undefined) ??
      'Untitled project',
    type: ((project.type as AdminProjectRow['type'] | undefined) ?? 'website') as AdminProjectRow['type'],
    template:
      ((project.template as string | undefined) ??
        (project.businessType as string | undefined) ??
        'default') as string,
    paymentStatus:
      ((project.paymentStatus as PaymentStatus | undefined) ?? 'pending') as PaymentStatus,
    published: Boolean(project.published),
    status: ((project.status as 'draft' | 'ready' | undefined) ?? 'draft') as 'draft' | 'ready',
    createdAt: (project.createdAt as Date | undefined) ?? new Date(0),
    updatedAt: (project.updatedAt as Date | undefined) ?? new Date(0),
    slug: slug ?? undefined,
    liveUrl: liveUrl ?? null,
    entitlement: {
      status: resolvedEntitlementStatus,
      validFrom,
      validUntil,
      daysLeft: computeDaysLeft(validUntil),
      durationYears: durationYears ?? undefined,
    },
    paymentInfo: latestOrder
      ? {
          amount: Number(((latestOrder.amount as number | undefined) ?? 0) / 100),
          currency: (latestOrder.currency as string | undefined) ?? 'INR',
          razorpayOrderId: (latestOrder.razorpayOrderId as string | undefined) ?? null,
          razorpayPaymentId: (latestPayment?.razorpayPaymentId as string | undefined) ?? null,
          paidAt: (latestPayment?.paidAt as Date | undefined) ?? null,
          durationYears: durationYears ?? undefined,
        }
      : null,
  };
}

async function loadEnrichmentMaps(projectIds: string[]): Promise<EnrichmentMaps> {
  const objectIds = projectIds
    .filter(Boolean)
    .map((id) => new Types.ObjectId(id));

  const orders = await OrderModel.find({ projectId: { $in: objectIds } })
    .sort({ createdAt: -1 })
    .lean();

  const latestOrderByProjectId = new Map<string, Record<string, unknown>>();
  for (const order of orders) {
    const projectId = toObjectIdString(order.projectId);
    if (!latestOrderByProjectId.has(projectId)) {
      latestOrderByProjectId.set(projectId, order as unknown as Record<string, unknown>);
    }
  }

  const orderIds = orders.map((o) => o._id);
  const payments = await PaymentModel.find({
    orderId: { $in: orderIds },
    verified: true,
  })
    .sort({ paidAt: -1, createdAt: -1 })
    .lean();

  const paymentByOrderId = new Map<string, Record<string, unknown>>();
  const latestPaymentByProjectId = new Map<string, Record<string, unknown>>();
  for (const payment of payments) {
    const orderId = toObjectIdString(payment.orderId);
    if (!paymentByOrderId.has(orderId)) {
      paymentByOrderId.set(orderId, payment as unknown as Record<string, unknown>);
    }
    const projectId = toObjectIdString(payment.projectId);
    if (!latestPaymentByProjectId.has(projectId)) {
      latestPaymentByProjectId.set(projectId, payment as unknown as Record<string, unknown>);
    }
  }

  const entitlements = await EntitlementModel.find({
    projectId: { $in: objectIds },
  })
    .sort({ validUntil: -1, createdAt: -1 })
    .lean();

  const latestEntitlementByProjectId = new Map<string, Record<string, unknown>>();
  for (const entitlement of entitlements) {
    const projectId = toObjectIdString(entitlement.projectId);
    if (!latestEntitlementByProjectId.has(projectId)) {
      latestEntitlementByProjectId.set(projectId, entitlement as unknown as Record<string, unknown>);
    }
  }

  // Prefer payment matched to each project's latest order when available.
  for (const [projectId, order] of latestOrderByProjectId.entries()) {
    const orderPayment = paymentByOrderId.get(toObjectIdString(order._id));
    if (orderPayment) {
      latestPaymentByProjectId.set(projectId, orderPayment);
    }
  }

  return {
    latestOrderByProjectId,
    latestPaymentByProjectId,
    latestEntitlementByProjectId,
  };
}

export async function listUsersProjectsAdmin(_req: Request, res: Response) {
  const users = await UserModel.find().sort({ createdAt: -1 }).lean();
  const userIds = users.map((u) => u._id);
  const projects = await ProjectModel.find({
    userId: { $in: userIds as Types.ObjectId[] },
  })
    .sort({ updatedAt: -1 })
    .lean();
  const paidOrders = await OrderModel.find({
    userId: { $in: userIds as Types.ObjectId[] },
    status: 'paid',
  })
    .select('userId amount')
    .lean();
  const projectIds = projects.map((p) => String(p._id));
  const enrichment = await loadEnrichmentMaps(projectIds);

  const byUserId = new Map<string, AdminProjectRow[]>();
  for (const project of projects) {
    const userId = String(project.userId);
    const entry: AdminProjectRow = toAdminProjectRow(
      project as unknown as Record<string, unknown>,
      enrichment,
    );
    const list = byUserId.get(userId) ?? [];
    list.push(entry);
    byUserId.set(userId, list);
  }

  const totalSpentByUserId = new Map<string, number>();
  for (const order of paidOrders) {
    const userId = toObjectIdString(order.userId);
    const prev = totalSpentByUserId.get(userId) ?? 0;
    totalSpentByUserId.set(userId, prev + Number((order.amount as number | undefined) ?? 0) / 100);
  }

  const items: AdminUserRow[] = users.map((user) => {
    const projectsForUser = byUserId.get(String(user._id)) ?? [];
    const paymentSummary: Record<PaymentStatus, number> = {
      pending: 0,
      paid: 0,
      failed: 0,
      refunded: 0,
    };
    let totalSpent = 0;

    for (const p of projectsForUser) {
      const latestOrder = enrichment.latestOrderByProjectId.get(p.id);
      const normalizedStatus = orderStatusToPaymentStatus(latestOrder?.status as OrderStatus | undefined);
      paymentSummary[normalizedStatus] += 1;
      if (normalizedStatus === 'paid') {
        totalSpent += Number((latestOrder?.amount as number | undefined) ?? 0) / 100;
      }
    }

    return {
      id: String(user._id),
      firebaseUid: user.firebaseUid,
      email: user.email ?? null,
      phone: user.phone ?? null,
      name: user.name ?? null,
      createdAt: user.createdAt ?? null,
      lastLoginAt: user.lastLoginAt ?? null,
      totalSpent: Number(totalSpent.toFixed(2)),
      projectCount: projectsForUser.length,
      paymentSummary,
      projects: projectsForUser,
    };
  });

  items.sort(
    (a, b) =>
      b.totalSpent - a.totalSpent ||
      b.projectCount - a.projectCount ||
      a.email?.localeCompare(b.email ?? '') ||
      0,
  );

  const paidProjects = projects.filter((p) => p.paymentStatus === 'paid').length;
  const totalRevenue = Array.from(totalSpentByUserId.values()).reduce((sum, value) => sum + value, 0);
  const activeSubscriptions = Array.from(enrichment.latestEntitlementByProjectId.values()).filter(
    (e) => (e.status as string | undefined) === 'active',
  ).length;

  res.json({
    items,
    totals: {
      users: items.length,
      projects: projects.length,
      paidProjects,
      totalRevenue: Number(totalRevenue.toFixed(2)),
      activeSubscriptions,
    },
  });
}

export async function adminUnpublishProject(req: Request, res: Response) {
  const projectId = String(req.params.id);
  const project = await ProjectModel.findById(projectId);
  if (!project) throw new HttpError(404, 'Project not found');

  project.published = false;
  project.status = 'draft';
  await project.save();
  const enrichment = await loadEnrichmentMaps([projectId]);

  res.json({
    ok: true,
    project: toAdminProjectRow(
      project.toObject() as unknown as Record<string, unknown>,
      enrichment,
    ),
  });
}

export async function adminGetProject(req: Request, res: Response) {
  const projectId = String(req.params.id);
  const project = await ProjectModel.findById(projectId).lean();
  if (!project) throw new HttpError(404, 'Project not found');
  const normalized = normalizeProjectDoc(project as unknown as Record<string, unknown>);
  res.json({ project: normalized });
}

export async function adminUpdateProject(req: Request, res: Response) {
  const projectId = String(req.params.id);
  const payload = req.body as {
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
    data?: unknown;
    configData?: unknown;
  };

  const project = await ProjectModel.findById(projectId);
  if (!project) throw new HttpError(404, 'Project not found');

  if (payload.projectName !== undefined) {
    project.projectName = payload.projectName;
    project.businessName = payload.projectName;
    project.title = payload.projectName;
  }
  if (payload.template !== undefined) {
    project.template = payload.template;
    project.businessType = payload.template;
  }
  if (payload.type !== undefined) project.type = payload.type;
  if (payload.businessType !== undefined) {
    project.businessType = payload.businessType;
    project.template = payload.businessType;
  }
  if (payload.businessName !== undefined) project.businessName = payload.businessName;
  if (payload.title !== undefined) project.title = payload.title;
  const configType = (payload.type ?? project.type) as ProjectType;
  if (payload.data !== undefined) {
    const sanitized = sanitizeProjectConfigByType(
      payload.data as Record<string, unknown>,
      configType,
    );
    project.data = sanitized;
    project.configData = sanitized;
  }
  if (payload.configData !== undefined) {
    const sanitized = sanitizeProjectConfigByType(
      payload.configData as Record<string, unknown>,
      configType,
    );
    project.configData = sanitized;
    project.data = sanitized;
  }
  if (payload.status !== undefined) project.status = payload.status;
  if (payload.paymentStatus !== undefined) project.paymentStatus = payload.paymentStatus;
  if (payload.published !== undefined) project.published = payload.published;
  if (payload.slug !== undefined) {
    const requested = String(payload.slug).trim();
    if (!requested) {
      project.slug = undefined;
    } else {
      project.slug = await createUniqueProjectSlug(requested, projectId);
    }
  }

  await project.save();
  const enrichment = await loadEnrichmentMaps([projectId]);
  res.json({
    ok: true,
    project: toAdminProjectRow(
      project.toObject() as unknown as Record<string, unknown>,
      enrichment,
    ),
  });
}

export async function adminGetPricing(_req: Request, res: Response) {
  const matrixInr = await getProjectPlanPriceMatrixInr();
  res.json({ matrixInr });
}

export async function adminUpdatePricing(req: Request, res: Response) {
  const body = req.body as { matrixInr?: PriceMatrixInr };
  if (!body?.matrixInr) throw new HttpError(400, 'matrixInr is required');
  const matrixInr = await setProjectPlanPriceMatrixInr(body.matrixInr);
  res.json({ ok: true, matrixInr });
}
