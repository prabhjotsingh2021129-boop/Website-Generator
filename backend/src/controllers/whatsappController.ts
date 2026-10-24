import type { Request, Response } from 'express';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import {
  isWhatsappConfigured,
  parseIncomingMessages,
  verifyWebhookSignature,
} from '../services/whatsapp/whatsappApi.js';
import { timingSafeEqualString } from '../utils/timingSafeCompare.js';
import {
  getPreviewByToken,
  handleIncomingText,
} from '../services/whatsapp/conversationService.js';

export async function verifyWhatsappWebhook(req: Request, res: Response) {
  // Without a configured token `undefined === undefined` would pass and echo
  // hub.challenge straight back, so refuse the handshake until it is set.
  if (!env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(503).json({ ok: false, error: 'WhatsApp not configured' });
  }

  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && timingSafeEqualString(
    typeof token === 'string' ? token : undefined,
    env.WHATSAPP_VERIFY_TOKEN,
  )) {
    // Respond as plain text: the challenge is caller-supplied and must never be
    // served as HTML on this origin.
    res.status(200).type('text/plain').send(String(challenge ?? ''));
    return;
  }
  throw new HttpError(403, 'WhatsApp webhook verification failed');
}

export async function receiveWhatsappWebhook(req: Request, res: Response) {
  if (!isWhatsappConfigured()) {
    return res.status(503).json({ ok: false, error: 'WhatsApp not configured' });
  }

  const rawBody = req.body as Buffer;
  const signature = req.get('X-Hub-Signature-256');
  if (!verifyWebhookSignature(rawBody, signature)) {
    throw new HttpError(401, 'Invalid WhatsApp webhook signature');
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody.toString('utf8'));
  } catch {
    throw new HttpError(400, 'Invalid JSON payload');
  }

  const messages = parseIncomingMessages(payload);
  for (const msg of messages) {
    try {
      await handleIncomingText(msg.from, msg.text, msg.messageId);
    } catch (err) {
      console.error('[whatsapp] handle message failed', err);
    }
  }

  return res.json({ ok: true });
}

export async function getWhatsappPreview(req: Request, res: Response) {
  const token = String(req.params.token);
  const preview = await getPreviewByToken(token);
  if (!preview) {
    throw new HttpError(404, 'Preview not found or expired');
  }
  return res.json(preview);
}
