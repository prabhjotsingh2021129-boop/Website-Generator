import type { Request, Response } from 'express';
import { OrderModel } from '../models/Order.js';
import { PaymentModel } from '../models/Payment.js';
import { ProjectModel } from '../models/Project.js';
import { findUserByFirebaseUid } from '../services/userService.js';
import { requireOwnedProject } from '../services/projectService.js';
import { createOrRefreshEntitlement } from '../services/entitlement/entitlementService.js';
import {
  getRazorpayClient,
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from '../services/payments/razorpayService.js';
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
  const { projectId } = req.body as { projectId: string };
  const project = await requireOwnedProject(projectId, String(user._id));
  const projectType = project.type ?? 'website';

  const amount = env.PRICE_PROJECT_DOWNLOAD_INR * 100;
  const currency = 'INR';
  const compactReceipt = `p${projectId.slice(-8)}${Date.now().toString().slice(-8)}`;
  const razorpayOrder = await getRazorpayClient().orders.create({
    amount,
    currency,
    receipt: compactReceipt,
    notes: {
      purpose: `${projectType}_download_90d`,
      projectId,
      userId: String(user._id),
      projectType,
    },
  });

  const order = await OrderModel.create({
    userId: user._id,
    projectId,
    amount,
    currency,
    status: 'created',
    razorpayOrderId: razorpayOrder.id,
    purpose: `${projectType}_download_90d`,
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
  });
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
    order.status = 'paid';
    await order.save();
    await createOrRefreshEntitlement({
      userId: String(order.userId),
      projectId: String(order.projectId),
      orderId: String(order._id),
      paidAt: new Date(),
      projectType: project?.type ?? 'website',
    });
    await ProjectModel.updateOne({ _id: order.projectId }, { $set: { paymentStatus: 'paid' } });
  }

  res.json({ ok: true, status: 'paid' });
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
  });
  await ProjectModel.updateOne({ _id: order.projectId }, { $set: { paymentStatus: 'paid' } });

  return res.json({ ok: true });
}

