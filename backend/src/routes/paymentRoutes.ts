import { Router } from 'express';
import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { validateBody } from '../middleware/validate.js';
import { createOrderSchema, verifyClientPaymentSchema } from '../validators/schemas.js';
import {
  createCheckoutOrder,
  getCheckoutQuote,
  getPublicPricingMatrix,
  handleWebhook,
  verifyClientPayment,
} from '../controllers/paymentController.js';

export const paymentRoutes = Router();

paymentRoutes.post(
  '/checkout/create-order',
  requireAuth,
  validateBody(createOrderSchema),
  asyncHandler(createCheckoutOrder),
);
paymentRoutes.get('/checkout/quote', requireAuth, asyncHandler(getCheckoutQuote));
paymentRoutes.get('/pricing/matrix', asyncHandler(getPublicPricingMatrix));
paymentRoutes.post(
  '/payments/verify-client',
  requireAuth,
  validateBody(verifyClientPaymentSchema),
  asyncHandler(verifyClientPayment),
);

// Important: keep raw body for signature verification.
paymentRoutes.post(
  '/payments/webhook',
  express.raw({ type: '*/*' }),
  asyncHandler(handleWebhook),
);

