import { z } from 'zod';

const slugSchema = z
  .string()
  .min(2)
  .max(64)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers, and hyphens only');

export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

/** Route params that address a single document by Mongo ObjectId. */
export const objectIdParamSchema = z.object({ id: objectIdSchema });

export const createProjectSchema = z.object({
  title: z.string().optional(),
  type: z.enum(['business-card', 'mini-site', 'website']).optional(),
  slug: slugSchema.optional(),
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
  slug: slugSchema.optional(),
  template: z.string().min(2).optional(),
  projectName: z.string().min(2).optional(),
  data: z.record(z.unknown()).optional(),
  businessName: z.string().min(2).optional(),
  businessType: z.string().min(2).optional(),
  configData: z.record(z.unknown()).optional(),
  latestPreviewMeta: z.record(z.unknown()).optional(),
  status: z.enum(['draft', 'ready']).optional(),
  // `published` and `paymentStatus` are intentionally absent: they are derived from
  // verified payments (payment verification, Razorpay webhook, admin review) and must
  // never be settable by the project owner. See backend/tests/publishing-routes.unit.test.ts.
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

export const submitManualPaymentSchema = z.object({
  projectId: objectIdSchema,
  durationYears: z.union([z.literal(1), z.literal(2), z.literal(5)]),
  utr: z
    .string()
    .trim()
    .max(40)
    .regex(/^[A-Za-z0-9\-]*$/, 'UTR can contain letters, numbers, and hyphen only')
    .optional(),
  screenshotUrl: z
    .string()
    .trim()
    .min(20)
    .refine(
      (value) => value.startsWith('data:image/') || value.startsWith('http://') || value.startsWith('https://'),
      'Screenshot must be an image data URL or public image URL',
    ),
});

export const adminReviewManualPaymentSchema = z
  .object({
    decision: z.enum(['approved', 'rejected']),
    note: z.string().trim().max(500).optional(),
    rejectionReason: z.string().trim().max(500).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.decision === 'rejected' && !value.rejectionReason) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['rejectionReason'],
        message: 'rejectionReason is required when decision is rejected',
      });
    }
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

