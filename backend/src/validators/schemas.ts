import { z } from 'zod';

export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

export const createProjectSchema = z.object({
  title: z.string().optional(),
  businessName: z.string().min(2),
  businessType: z.string().min(2),
  configData: z.record(z.unknown()),
  latestPreviewMeta: z.record(z.unknown()).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().optional(),
  businessName: z.string().min(2).optional(),
  businessType: z.string().min(2).optional(),
  configData: z.record(z.unknown()).optional(),
  latestPreviewMeta: z.record(z.unknown()).optional(),
  status: z.enum(['draft', 'ready']).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
});

export const createOrderSchema = z.object({
  projectId: objectIdSchema,
});

export const verifyClientPaymentSchema = z.object({
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

