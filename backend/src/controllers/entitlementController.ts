import type { Request, Response } from 'express';
import dayjs from 'dayjs';
import { ProjectModel } from '../models/Project.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import {
  buildPublicProjectUrl,
  requireOwnedProject,
} from '../services/projectService.js';
import {
  getLatestEntitlement,
} from '../services/entitlement/entitlementService.js';
import { ManualPaymentSubmissionModel } from '../models/ManualPaymentSubmission.js';
import { HttpError } from '../utils/httpError.js';

async function getCurrentUser(req: Request) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(401, 'User missing, run /auth/sync-user');
  return user;
}

export async function getProjectEntitlement(req: Request, res: Response) {
  const user = await getCurrentUser(req);
  const projectId = String(req.params.id);
  await requireOwnedProject(projectId, String(user._id));
  const entitlement = await getLatestEntitlement(String(user._id), projectId);

  const daysLeft =
    entitlement?.validUntil && dayjs(entitlement.validUntil).isAfter(dayjs())
      ? dayjs(entitlement.validUntil).diff(dayjs(), 'day')
      : 0;

  res.json({
    entitlement: entitlement
      ? {
          id: entitlement._id,
          status: entitlement.status,
          validFrom: entitlement.validFrom,
          validUntil: entitlement.validUntil,
          daysLeft,
          canPublish: entitlement.status === 'active',
        }
      : null,
  });
}


export async function myWebsites(req: Request, res: Response) {
  const user = await getCurrentUser(req);
  const projects = await ProjectModel.find({ userId: user._id }).sort({ updatedAt: -1 });
  const projectIds = projects.map((project) => project._id);
  const manualSubmissions = await ManualPaymentSubmissionModel.find({
    projectId: { $in: projectIds },
  })
    .sort({ createdAt: -1 })
    .lean();
  const latestManualSubmissionByProject = new Map<string, (typeof manualSubmissions)[number]>();
  for (const submission of manualSubmissions) {
    const key = String(submission.projectId);
    if (!latestManualSubmissionByProject.has(key)) {
      latestManualSubmissionByProject.set(key, submission);
    }
  }

  const items = await Promise.all(
    projects.map(async (project) => {
      const entitlement = await getLatestEntitlement(String(user._id), String(project._id));
      const manualSubmission = latestManualSubmissionByProject.get(String(project._id));
      const daysLeft =
        entitlement?.validUntil && dayjs(entitlement.validUntil).isAfter(dayjs())
          ? dayjs(entitlement.validUntil).diff(dayjs(), 'day')
          : 0;

      return {
        id: project._id,
        title: project.title || project.projectName || project.businessName,
        projectName: project.projectName || project.businessName,
        projectType: project.type || 'website',
        status: project.status || 'draft',
        paymentStatus: project.paymentStatus || 'pending',
        template: project.template || project.businessType,
        slug: project.slug,
        businessName: project.businessName,
        businessType: project.businessType,
        updatedAt: project.updatedAt,
        published: project.published,
        liveUrl:
          project.published && project.paymentStatus === 'paid'
            ? buildPublicProjectUrl(project.slug || String(project._id))
            : null,
        manualPaymentReview: manualSubmission
          ? {
              status: manualSubmission.status,
              createdAt: manualSubmission.createdAt,
              reviewedAt: manualSubmission.adminReview?.reviewedAt ?? null,
              rejectionReason:
                manualSubmission.adminReview?.rejectionReason ??
                manualSubmission.adminReview?.note ??
                null,
            }
          : null,
        entitlement: entitlement
          ? {
              status: entitlement.status,
              validUntil: entitlement.validUntil,
              daysLeft,
            }
          : { status: 'expired', validUntil: null, daysLeft: 0 },
      };
    }),
  );

  res.json({ items });
}

export async function myProjects(req: Request, res: Response) {
  return myWebsites(req, res);
}

export async function publishProject(req: Request, res: Response) {
  const user = await getCurrentUser(req);
  const projectId = String(req.params.id);
  const project = await requireOwnedProject(projectId, String(user._id));
  if (project.paymentStatus !== 'paid') {
    throw new HttpError(402, 'Payment required before publishing');
  }
  project.published = true;
  project.status = 'ready';
  await project.save();
  res.json({
    ok: true,
    published: true,
    projectId,
    route: `/site/${project.slug ?? project._id}`,
    liveUrl: buildPublicProjectUrl(project.slug || String(project._id)),
  });
}

export async function renewProject(req: Request, res: Response) {
  const user = await getCurrentUser(req);
  const projectId = String(req.params.id);
  await requireOwnedProject(projectId, String(user._id));
  res.json({ ok: true, projectId, action: 'renew', message: 'Create a checkout order to renew this project.' });
}

