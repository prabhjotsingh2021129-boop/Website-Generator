import type { Request, Response } from 'express';
import { OrderModel } from '../models/Order.js';
import { PaymentModel } from '../models/Payment.js';
import { ProjectModel } from '../models/Project.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import {
  createUniqueProjectSlug,
  normalizeProjectDoc,
  requireOwnedProject,
  toSlug,
} from '../services/projectService.js';
import { createOrRefreshEntitlement } from '../services/entitlement/entitlementService.js';
import {
  getRazorpayClient,
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from '../services/payments/razorpayService.js';
import {
  getProjectPlanPriceMatrixInr,
  getDurationYearsFromOrderLike,
  getProjectPlanAmountInPaise,
  normalizePlanDurationYears,
} from '../services/payments/pricingService.js';
import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

async function currentUser(req: Request) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(401, 'User missing, run /auth/sync-user');
  return user;
}

export async function createCheckoutOrder(req: Request, res: Response) {
  const user = await currentUser(req);
  const { projectId, durationYears } = req.body as { projectId: string; durationYears?: number };
  const project = await requireOwnedProject(projectId, String(user._id));
  const projectType = project.type ?? 'website';
  const normalizedDurationYears = normalizePlanDurationYears(durationYears);

  const amount = await getProjectPlanAmountInPaise(projectType, normalizedDurationYears);
  const currency = 'INR';
  const compactReceipt = `p${projectId.slice(-8)}${Date.now().toString().slice(-8)}`;
  const razorpayOrder = await getRazorpayClient().orders.create({
    amount,
    currency,
    receipt: compactReceipt,
    notes: {
      purpose: `${projectType}_publish_${normalizedDurationYears}y`,
      projectId,
      userId: String(user._id),
      projectType,
      durationYears: normalizedDurationYears,
    },
  });

  const order = await OrderModel.create({
    userId: user._id,
    projectId,
    amount,
    currency,
    status: 'created',
    razorpayOrderId: razorpayOrder.id,
    purpose: `${projectType}_publish_${normalizedDurationYears}y`,
    notes: razorpayOrder.notes,
  });

  return res.status(201).json({
    order,
    razorpay: {
      keyId: env.RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    },
    plan: {
      projectType,
      durationYears: normalizedDurationYears,
      amount,
      currency,
    },
  });
}

export async function getCheckoutQuote(req: Request, res: Response) {
  const user = await currentUser(req);
  const projectId = String(req.query.projectId ?? '');
  const durationYears = req.query.durationYears;
  if (!projectId) throw new HttpError(400, 'projectId is required');
  const project = await requireOwnedProject(projectId, String(user._id));
  const projectType = project.type ?? 'website';
  const normalizedDurationYears = normalizePlanDurationYears(durationYears);
  const amount = await getProjectPlanAmountInPaise(projectType, normalizedDurationYears);
  return res.json({
    projectId,
    projectType,
    durationYears: normalizedDurationYears,
    amount,
    currency: 'INR',
  });
}

export async function getPublicPricingMatrix(_req: Request, res: Response) {
  const matrixInr = await getProjectPlanPriceMatrixInr();
  return res.json({ matrixInr });
}

export async function verifyClientPayment(req: Request, res: Response) {
  const user = await currentUser(req);
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body as {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  };

  const order = await OrderModel.findOne({ razorpayOrderId });
  if (!order || String(order.userId) !== String(user._id)) {
    throw new HttpError(404, 'Order not found');
  }

  const ok = verifyRazorpaySignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature,
  });

  if (!ok) throw new HttpError(400, 'Invalid payment signature');

  await PaymentModel.findOneAndUpdate(
    { razorpayPaymentId },
    {
      orderId: order._id,
      userId: order.userId,
      projectId: order.projectId,
      razorpayPaymentId,
      razorpaySignature,
      verified: true,
      paidAt: new Date(),
    },
    { upsert: true, new: true },
  );

  if (order.status !== 'paid') {
    const project = await ProjectModel.findById(order.projectId);
    const slug = await createUniqueProjectSlug(
      project?.slug ?? toSlug(project?.projectName ?? project?.businessName ?? 'project'),
      String(order.projectId),
    );
    order.status = 'paid';
    await order.save();
    await createOrRefreshEntitlement({
      userId: String(order.userId),
      projectId: String(order.projectId),
      orderId: String(order._id),
      paidAt: new Date(),
      projectType: project?.type ?? 'website',
      durationYears: getDurationYearsFromOrderLike(order),
    });
    await ProjectModel.updateOne(
      { _id: order.projectId },
      {
        $set: {
          paymentStatus: 'paid',
          published: true,
          status: 'ready',
          slug,
        },
      },
    );
  }

  const updatedProject = await ProjectModel.findById(order.projectId);
  res.json({
    ok: true,
    status: 'paid',
    project: updatedProject ? normalizeProjectDoc(updatedProject.toObject()) : null,
  });
}

export async function handleWebhook(req: Request, res: Response) {
  const signature = req.headers['x-razorpay-signature'] as string | undefined;
  const rawBody = req.body as Buffer;
  const valid = verifyWebhookSignature(rawBody, signature);
  if (!valid) throw new HttpError(401, 'Invalid webhook signature');

  const event = JSON.parse(rawBody.toString('utf8')) as {
    event: string;
    payload?: {
      payment?: {
        entity?: {
          id: string;
          order_id: string;
          method?: string;
          captured?: boolean;
          created_at?: number;
        };
      };
    };
  };

  if (event.event !== 'payment.captured') {
    return res.json({ ok: true, ignored: true });
  }

  const paymentEntity = event.payload?.payment?.entity;
  if (!paymentEntity?.id || !paymentEntity.order_id) {
    throw new HttpError(400, 'Malformed webhook payload');
  }

  const existingPayment = await PaymentModel.findOne({ razorpayPaymentId: paymentEntity.id });
  if (existingPayment?.verified) {
    return res.json({ ok: true, idempotent: true });
  }

  const order = await OrderModel.findOne({ razorpayOrderId: paymentEntity.order_id });
  if (!order) throw new HttpError(404, 'Order not found for webhook');

  await PaymentModel.findOneAndUpdate(
    { razorpayPaymentId: paymentEntity.id },
    {
      orderId: order._id,
      userId: order.userId,
      projectId: order.projectId,
      razorpayPaymentId: paymentEntity.id,
      method: paymentEntity.method,
      verified: true,
      paidAt: paymentEntity.created_at
        ? new Date(paymentEntity.created_at * 1000)
        : new Date(),
      rawWebhookEvent: event,
    },
    { upsert: true, new: true },
  );

  if (order.status !== 'paid') {
    order.status = 'paid';
    await order.save();
  }

  await createOrRefreshEntitlement({
    userId: String(order.userId),
    projectId: String(order.projectId),
    orderId: String(order._id),
    paidAt: paymentEntity.created_at ? new Date(paymentEntity.created_at * 1000) : new Date(),
    projectType: (await ProjectModel.findById(order.projectId))?.type ?? 'website',
    durationYears: getDurationYearsFromOrderLike(order),
  });
  const project = await ProjectModel.findById(order.projectId);
  const slug = await createUniqueProjectSlug(
    project?.slug ?? toSlug(project?.projectName ?? project?.businessName ?? 'project'),
    String(order.projectId),
  );
  await ProjectModel.updateOne(
    { _id: order.projectId },
    {
      $set: {
        paymentStatus: 'paid',
        published: true,
        status: 'ready',
        slug,
      },
    },
  );

  return res.json({ ok: true });
}

