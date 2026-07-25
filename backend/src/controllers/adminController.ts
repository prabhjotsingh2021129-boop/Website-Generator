import type { Request, Response } from 'express';
import { Types } from 'mongoose';
import { UserModel } from '../models/User.js';
import { ProjectModel } from '../models/Project.js';
import { HttpError } from '../utils/httpError.js';
import {
  getProjectPlanPriceMatrixInr,
  setProjectPlanPriceMatrixInr,
  type PriceMatrixInr,
} from '../services/payments/pricingService.js';

type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

type AdminProjectRow = {
  id: string;
  projectName: string;
  type: 'business-card' | 'mini-site' | 'website';
  template: string;
  paymentStatus: PaymentStatus;
  published: boolean;
  status: 'draft' | 'ready';
  updatedAt: Date;
};

type AdminUserRow = {
  id: string;
  firebaseUid: string;
  email: string | null;
  phone: string | null;
  name: string | null;
  lastLoginAt: Date | null;
  projectCount: number;
  paymentSummary: Record<PaymentStatus, number>;
  projects: AdminProjectRow[];
};

function toAdminProjectRow(project: Record<string, unknown>): AdminProjectRow {
  return {
    id: String(project._id),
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
    updatedAt: (project.updatedAt as Date | undefined) ?? new Date(0),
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

  const byUserId = new Map<string, AdminProjectRow[]>();
  for (const project of projects) {
    const userId = String(project.userId);
    const entry: AdminProjectRow = toAdminProjectRow(project as unknown as Record<string, unknown>);
    const list = byUserId.get(userId) ?? [];
    list.push(entry);
    byUserId.set(userId, list);
  }

  const items: AdminUserRow[] = users.map((user) => {
    const projectsForUser = byUserId.get(String(user._id)) ?? [];
    const paymentSummary: Record<PaymentStatus, number> = {
      pending: 0,
      paid: 0,
      failed: 0,
      refunded: 0,
    };
    for (const p of projectsForUser) paymentSummary[p.paymentStatus] += 1;

    return {
      id: String(user._id),
      firebaseUid: user.firebaseUid,
      email: user.email ?? null,
      phone: user.phone ?? null,
      name: user.name ?? null,
      lastLoginAt: user.lastLoginAt ?? null,
      projectCount: projectsForUser.length,
      paymentSummary,
      projects: projectsForUser,
    };
  });

  items.sort((a, b) => b.projectCount - a.projectCount || a.email?.localeCompare(b.email ?? '') || 0);

  res.json({
    items,
    totals: {
      users: items.length,
      projects: projects.length,
      paidProjects: projects.filter((p) => p.paymentStatus === 'paid').length,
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

  res.json({
    ok: true,
    project: toAdminProjectRow(project.toObject() as unknown as Record<string, unknown>),
  });
}

export async function adminUpdateProject(req: Request, res: Response) {
  const projectId = String(req.params.id);
  const payload = req.body as {
    projectName?: string;
    template?: string;
    status?: 'draft' | 'ready';
    paymentStatus?: PaymentStatus;
    published?: boolean;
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
  if (payload.status !== undefined) project.status = payload.status;
  if (payload.paymentStatus !== undefined) project.paymentStatus = payload.paymentStatus;
  if (payload.published !== undefined) project.published = payload.published;

  await project.save();
  res.json({
    ok: true,
    project: toAdminProjectRow(project.toObject() as unknown as Record<string, unknown>),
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
