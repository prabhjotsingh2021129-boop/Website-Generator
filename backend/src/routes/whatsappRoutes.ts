import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  getWhatsappPreview,
  receiveWhatsappWebhook,
  verifyWhatsappWebhook,
} from '../controllers/whatsappController.js';
import { getTelegramPreview } from '../controllers/telegramController.js';

export const whatsappRoutes = Router();

whatsappRoutes.get('/whatsapp/webhook', asyncHandler(verifyWhatsappWebhook));
whatsappRoutes.post('/whatsapp/webhook', asyncHandler(receiveWhatsappWebhook));
whatsappRoutes.get('/whatsapp/preview/:token', asyncHandler(getWhatsappPreview));
whatsappRoutes.get('/chat/preview/:token', asyncHandler(getTelegramPreview));
