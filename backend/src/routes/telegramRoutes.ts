import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  receiveTelegramWebhook,
} from '../controllers/telegramController.js';

export const telegramRoutes = Router();

telegramRoutes.post('/telegram/webhook', asyncHandler(receiveTelegramWebhook));
