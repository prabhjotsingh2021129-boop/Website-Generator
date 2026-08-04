import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { validateBody } from '../middleware/validate.js';
import {
  adminReviewManualPaymentSchema,
  submitManualPaymentSchema,
} from '../validators/schemas.js';
import {
  getManualPaymentAdmin,
  getManualPaymentConfig,
  listManualPaymentsAdmin,
  reviewManualPaymentAdmin,
  submitManualPayment,
} from '../controllers/manualPaymentController.js';

export const manualPaymentRoutes = Router();

manualPaymentRoutes.get('/payments/manual/config', requireAuth, asyncHandler(getManualPaymentConfig));
manualPaymentRoutes.post(
  '/payments/manual/submit',
  requireAuth,
  validateBody(submitManualPaymentSchema),
  asyncHandler(submitManualPayment),
);
manualPaymentRoutes.get(
  '/admin/manual-payments',
  requireAuth,
  requireAdmin,
  asyncHandler(listManualPaymentsAdmin),
);
manualPaymentRoutes.get(
  '/admin/manual-payments/:id',
  requireAuth,
  requireAdmin,
  asyncHandler(getManualPaymentAdmin),
);
manualPaymentRoutes.post(
  '/admin/manual-payments/:id/review',
  requireAuth,
  requireAdmin,
  validateBody(adminReviewManualPaymentSchema),
  asyncHandler(reviewManualPaymentAdmin),
);
