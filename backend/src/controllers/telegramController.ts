import type { Request, Response } from 'express';
import { HttpError } from '../utils/httpError.js';
import {
  isTelegramConfigured,
  parseTelegramUpdate,
  verifyTelegramWebhookSecret,
} from '../services/telegram/telegramApi.js';
import { handleIncomingText } from '../services/telegram/conversationService.js';
import { getPreviewByToken } from '../services/chat/previewService.js';

export async function receiveTelegramWebhook(req: Request, res: Response) {
  if (!isTelegramConfigured()) {
    return res.status(503).json({ ok: false, error: 'Telegram not configured' });
  }

  const secret = req.get('X-Telegram-Bot-Api-Secret-Token');
  if (!verifyTelegramWebhookSecret(secret)) {
    throw new HttpError(401, 'Invalid Telegram webhook secret');
  }

  const message = parseTelegramUpdate(req.body);
  if (message) {
    try {
      await handleIncomingText(message.chatId, message.text, message.messageId);
    } catch (err) {
      console.error('[telegram] handle message failed', err);
    }
  }

  return res.json({ ok: true });
}

export async function getTelegramPreview(req: Request, res: Response) {
  const token = String(req.params.token);
  const preview = await getPreviewByToken(token);
  if (!preview) {
    throw new HttpError(404, 'Preview not found or expired');
  }
  return res.json(preview);
}
