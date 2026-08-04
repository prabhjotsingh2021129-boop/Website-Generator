import type { Request, Response } from 'express';
import mongoose, { Types } from 'mongoose';
import { HttpError } from '../utils/httpError.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import { requireOwnedProject, createUniqueProjectSlug, buildPublicProjectUrl } from '../services/projectService.js';
import { normalizePlanDurationYears, getProjectPlanAmountInPaise } from '../services/payments/pricingService.js';
import { ManualPaymentSubmissionModel } from '../models/ManualPaymentSubmission.js';
import { ProjectModel } from '../models/Project.js';
import { OrderModel } from '../models/Order.js';
import { PaymentModel } from '../models/Payment.js';
import { createOrRefreshEntitlement } from '../services/entitlement/entitlementService.js';
import { UserModel } from '../models/User.js';
import {
  notifyAdminManualPaymentSubmitted,
  notifyUserManualPaymentApproved,
  notifyUserManualPaymentRejected,
} from '../services/notifications/manualPaymentNotifier.js';
import { env } from '../config/env.js';

async function currentUser(req: Request) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(401, 'User missing, run /auth/sync-user');
  return user;
}

function assertManualPaymentsEnabled() {
  if (!env.enableManualQrPayments) {
    throw new HttpError(403, 'Manual QR payments are not enabled');
  }
}

function normalizeUtr(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

export async function getManualPaymentConfig(_req: Request, res: Response) {
  assertManualPaymentsEnabled();
  res.json({
    enabled: true,
    upiId: env.MANUAL_UPI_ID ?? '',
    qrImageUrl: env.MANUAL_UPI_QR_IMAGE_URL ?? '',
  });
}

export async function submitManualPayment(req: Request, res: Response) {
  assertManualPaymentsEnabled();
  const user = await currentUser(req);
  const body = req.body as {
    projectId: string;
    durationYears: 1 | 2 | 5;
    utr?: string;
    screenshotUrl: string;
  };

  const project = await requireOwnedProject(body.projectId, String(user._id));
  const durationYears = normalizePlanDurationYears(body.durationYears);
  const amountInr = Math.round(
    (await getProjectPlanAmountInPaise(project.type ?? 'website', durationYears)) / 100,
  );
  const utr = normalizeUtr(body.utr ?? '');

  const existingPending = await ManualPaymentSubmissionModel.findOne({
    projectId: project._id,
    status: 'pending',
  });
  if (existingPending) {
    throw new HttpError(409, 'A manual payment request is already pending for this project');
  }

  const submission = await ManualPaymentSubmissionModel.create({
    userId: user._id,
    projectId: project._id,
    durationYears,
    amountInr,
    currency: 'INR',
    ...(utr ? { utr } : {}),
    screenshotUrl: body.screenshotUrl.trim(),
    status: 'pending',
  });

  void notifyAdminManualPaymentSubmitted({
    userNameOrEmail: user.name || user.email || user.phone || user.firebaseUid,
    projectName: project.projectName || project.businessName || project.title || 'Untitled project',
    projectId: String(project._id),
    amountInr,
    durationYears,
    utr,
    screenshotUrl: body.screenshotUrl.trim(),
  }).catch((error) => {
    console.error('[manual-payment] admin notify failed', error);
  });

  res.status(201).json({
    ok: true,
    submission: {
      id: String(submission._id),
      status: submission.status,
      projectId: String(submission.projectId),
      amountInr: submission.amountInr,
      durationYears: submission.durationYears,
      utr: submission.utr,
      createdAt: submission.createdAt,
    },
  });
}

export async function listManualPaymentsAdmin(req: Request, res: Response) {
  assertManualPaymentsEnabled();
  await currentUser(req);
  const statusRaw = String(req.query.status ?? 'pending');
  const status = statusRaw === 'approved' || statusRaw === 'rejected' ? statusRaw : 'pending';
  const items = await ManualPaymentSubmissionModel.find({ status })
    .sort({ createdAt: -1 })
    .lean();

  const projectIds = items.map((item) => item.projectId).filter(Boolean);
  const userIds = items.map((item) => item.userId).filter(Boolean);
  const [projects, users] = await Promise.all([
    ProjectModel.find({ _id: { $in: projectIds } }).select('projectName businessName title type slug').lean(),
    UserModel.find({ _id: { $in: userIds } }).select('name email phone firebaseUid').lean(),
  ]);
  const projectMap = new Map(projects.map((p) => [String(p._id), p]));
  const userMap = new Map(users.map((u) => [String(u._id), u]));

  res.json({
    items: items.map((item) => {
      const project = projectMap.get(String(item.projectId));
      const user = userMap.get(String(item.userId));
      return {
        id: String(item._id),
        status: item.status,
        amountInr: item.amountInr,
        currency: item.currency,
        durationYears: item.durationYears,
        utr: item.utr,
        screenshotUrl: item.screenshotUrl,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        adminReview: item.adminReview ?? null,
        approvalSnapshot: item.approvalSnapshot ?? null,
        project: project
          ? {
              id: String(project._id),
              projectName: project.projectName || project.businessName || project.title || 'Untitled project',
              type: project.type || 'website',
              slug: project.slug || null,
            }
          : null,
        user: user
          ? {
              id: String(user._id),
              name: user.name || null,
              email: user.email || null,
              phone: user.phone || null,
              firebaseUid: user.firebaseUid,
            }
          : null,
      };
    }),
  });
}

export async function getManualPaymentAdmin(req: Request, res: Response) {
  assertManualPaymentsEnabled();
  await currentUser(req);
  const id = String(req.params.id);
  if (!Types.ObjectId.isValid(id)) throw new HttpError(400, 'Invalid submission id');
  const item = await ManualPaymentSubmissionModel.findById(id).lean();
  if (!item) throw new HttpError(404, 'Manual payment submission not found');
  const [project, user] = await Promise.all([
    ProjectModel.findById(item.projectId).select('projectName businessName title type slug').lean(),
    UserModel.findById(item.userId).select('name email phone firebaseUid').lean(),
  ]);
  res.json({
    item: {
      id: String(item._id),
      status: item.status,
      amountInr: item.amountInr,
      currency: item.currency,
      durationYears: item.durationYears,
      utr: item.utr,
      screenshotUrl: item.screenshotUrl,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      adminReview: item.adminReview ?? null,
      approvalSnapshot: item.approvalSnapshot ?? null,
      project: project
        ? {
            id: String(project._id),
            projectName: project.projectName || project.businessName || project.title || 'Untitled project',
            type: project.type || 'website',
            slug: project.slug || null,
          }
        : null,
      user: user
        ? {
            id: String(user._id),
            name: user.name || null,
            email: user.email || null,
            phone: user.phone || null,
            firebaseUid: user.firebaseUid,
          }
        : null,
    },
  });
}

export async function reviewManualPaymentAdmin(req: Request, res: Response) {
  assertManualPaymentsEnabled();
  const reviewer = await currentUser(req);
  const submissionId = String(req.params.id);
  if (!Types.ObjectId.isValid(submissionId)) throw new HttpError(400, 'Invalid submission id');
  const payload = req.body as {
    decision: 'approved' | 'rejected';
    note?: string;
    rejectionReason?: string;
  };

  const session = await mongoose.startSession();
  try {
    let responsePayload: Record<string, unknown> = {};
    await session.withTransaction(async () => {
      const submission = await ManualPaymentSubmissionModel.findById(submissionId).session(session);
      if (!submission) throw new HttpError(404, 'Manual payment submission not found');
      if (submission.status !== 'pending') {
        throw new HttpError(409, `Submission already ${submission.status}`);
      }

      if (payload.decision === 'rejected') {
        submission.status = 'rejected';
        submission.adminReview = {
          reviewedByUserId: reviewer._id,
          reviewedAt: new Date(),
          note: payload.note?.trim() || undefined,
          rejectionReason: payload.rejectionReason?.trim() || undefined,
        };
        await submission.save({ session });
        responsePayload = { ok: true, status: 'rejected' };
        return;
      }

      const project = await ProjectModel.findById(submission.projectId).session(session);
      if (!project) throw new HttpError(404, 'Project not found');
      if (project.paymentStatus === 'paid') {
        throw new HttpError(409, 'Project is already paid and cannot be approved again');
      }

      const paidAt = new Date();
      const slug = await createUniqueProjectSlug(
        project.slug || project.projectName || project.businessName || 'project',
        String(project._id),
      );
      const manualOrderId = `manual_${submission._id.toString().slice(-8)}_${Date.now()}`;
      const order = await OrderModel.create(
        [
          {
            userId: submission.userId,
            projectId: submission.projectId,
            amount: submission.amountInr * 100,
            currency: submission.currency || 'INR',
            status: 'paid',
            razorpayOrderId: manualOrderId,
            purpose: `${project.type ?? 'website'}_manual_qr_publish_${submission.durationYears}y`,
            notes: {
              source: 'manual_upi_qr',
              utr: submission.utr || undefined,
              manualPaymentSubmissionId: String(submission._id),
              durationYears: submission.durationYears,
            },
          },
        ],
        { session },
      ).then((docs) => docs[0]);

      const payment = await PaymentModel.create(
        [
          {
            orderId: order._id,
            userId: submission.userId,
            projectId: submission.projectId,
            razorpayPaymentId: `manual_${(submission.utr || `nOUTR_${submission._id.toString().slice(-6)}`)}_${Date.now()}`,
            method: 'manual_upi_qr',
            verified: true,
            paidAt,
            rawWebhookEvent: {
              source: 'manual_upi_qr',
              utr: submission.utr || undefined,
              approvedBy: String(reviewer._id),
              approvedAt: paidAt.toISOString(),
            },
          },
        ],
        { session },
      ).then((docs) => docs[0]);

      const entitlement = await createOrRefreshEntitlement({
        userId: String(submission.userId),
        projectId: String(submission.projectId),
        orderId: String(order._id),
        paidAt,
        projectType: project.type ?? 'website',
        durationYears: submission.durationYears,
      });

      project.paymentStatus = 'paid';
      project.published = true;
      project.status = 'ready';
      project.slug = slug;
      await project.save({ session });

      const liveUrl = buildPublicProjectUrl(project.slug || String(project._id));
      submission.status = 'approved';
      submission.adminReview = {
        reviewedByUserId: reviewer._id,
        reviewedAt: paidAt,
        note: payload.note?.trim() || undefined,
      };
      submission.approvalSnapshot = {
        approvedAmountInr: submission.amountInr,
        approvedDurationYears: submission.durationYears,
        orderId: order._id,
        paymentId: payment._id,
        entitlementId: entitlement._id,
        liveUrl,
      };
      await submission.save({ session });

      const projectName = project.projectName || project.businessName || project.title || 'Untitled project';
      responsePayload = {
        ok: true,
        status: 'approved',
        project: {
          id: String(project._id),
          projectName,
          liveUrl,
        },
      };
    });

    const reviewed = await ManualPaymentSubmissionModel.findById(submissionId).lean();
    if (payload.decision === 'rejected' && reviewed?.status === 'rejected') {
      const [user, project] = await Promise.all([
        UserModel.findById(reviewed.userId).select('name email phone firebaseUid').lean(),
        ProjectModel.findById(reviewed.projectId).select('projectName businessName title').lean(),
      ]);
      if (user?.email) {
        void notifyUserManualPaymentRejected({
          toEmail: user.email,
          userNameOrEmail: user.name || user.email || user.phone || user.firebaseUid,
          projectName:
            project?.projectName || project?.businessName || project?.title || 'Untitled project',
          rejectionReason:
            reviewed.adminReview?.rejectionReason ?? reviewed.adminReview?.note ?? undefined,
        }).catch((error) => {
          console.error('[manual-payment] user reject notify failed', error);
        });
      }
    }
    if (
      payload.decision === 'approved' &&
      reviewed?.status === 'approved'
    ) {
      const user = await UserModel.findById(reviewed.userId).select('name email phone firebaseUid').lean();
      const project = await ProjectModel.findById(reviewed.projectId).select('projectName businessName title slug').lean();
      if (user?.email && reviewed.approvalSnapshot?.liveUrl) {
        void notifyUserManualPaymentApproved({
          toEmail: user.email,
          userNameOrEmail: user.name || user.email || user.phone || user.firebaseUid,
          projectName:
            project?.projectName || project?.businessName || project?.title || 'Untitled project',
          liveUrl: reviewed.approvalSnapshot.liveUrl,
          durationYears: reviewed.durationYears as 1 | 2 | 5,
          amountInr: reviewed.amountInr,
        }).catch((error) => {
          console.error('[manual-payment] user notify failed', error);
        });
      }
    }

    res.json(responsePayload);
  } finally {
    await session.endSession();
  }
}
