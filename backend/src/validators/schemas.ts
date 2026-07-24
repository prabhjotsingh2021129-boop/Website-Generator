import { z } from 'zod';

export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

export const createProjectSchema = z.object({
  title: z.string().optional(),
  type: z.enum(['business-card', 'mini-site', 'website']).optional(),
  slug: z.string().min(2).optional(),
  template: z.string().min(2).optional(),
  projectName: z.string().min(2).optional(),
  data: z.record(z.unknown()).optional(),
  businessName: z.string().min(2).optional(),
  businessType: z.string().min(2).optional(),
  configData: z.record(z.unknown()).optional(),
  latestPreviewMeta: z.record(z.unknown()).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().optional(),
  type: z.enum(['business-card', 'mini-site', 'website']).optional(),
  slug: z.string().min(2).optional(),
  template: z.string().min(2).optional(),
  projectName: z.string().min(2).optional(),
  data: z.record(z.unknown()).optional(),
  businessName: z.string().min(2).optional(),
  businessType: z.string().min(2).optional(),
  configData: z.record(z.unknown()).optional(),
  latestPreviewMeta: z.record(z.unknown()).optional(),
  status: z.enum(['draft', 'ready']).optional(),
  published: z.boolean().optional(),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
});

export const createOrderSchema = z.object({
  projectId: objectIdSchema,
  durationYears: z.union([z.literal(1), z.literal(2), z.literal(5)]).default(1),
});

export const verifyClientPaymentSchema = z.object({
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

export const submitContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z
    .string()
    .min(7)
    .max(20)
    .regex(/^[+\d\s\-()]+$/, 'Invalid phone number format'),
  businessType: z.string().min(2).max(100),
  subject: z.string().min(2).max(160),
  message: z.string().min(5).max(4000),
});

