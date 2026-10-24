import crypto from 'crypto';
import { env } from '../../config/env.js';
import { buildPreviewUrl, createPreviewToken } from '../chat/previewUtils.js';

export { buildPreviewUrl, createPreviewToken };

/**
 * WhatsApp counts as configured only with the app secret present, because signature
 * verification now fails closed. Without it the webhook reports "not configured"
 * rather than rejecting every delivery as unsigned.
 */
export function isWhatsappConfigured(): boolean {
  return Boolean(
    env.WHATSAPP_ACCESS_TOKEN &&
      env.WHATSAPP_PHONE_NUMBER_ID &&
      env.WHATSAPP_VERIFY_TOKEN &&
      env.WHATSAPP_APP_SECRET,
  );
}

/**
 * Verifies Meta's `X-Hub-Signature-256` header against the raw request body.
 *
 * Fails closed when WHATSAPP_APP_SECRET is unset so a host that forgets NODE_ENV
 * cannot silently accept unsigned webhooks.
 */
export function verifyWebhookSignature(rawBody: Buffer, signatureHeader?: string): boolean {
  if (!env.WHATSAPP_APP_SECRET) return false;
  if (!signatureHeader?.startsWith('sha256=')) return false;
  const expected = signatureHeader.slice(7);
  const digest = crypto
    .createHmac('sha256', env.WHATSAPP_APP_SECRET)
    .update(rawBody)
    .digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function sendWhatsappText(toPhone: string, body: string): Promise<void> {
  if (!isWhatsappConfigured()) {
    console.warn('[whatsapp] Not configured — would send:', { toPhone, body });
    return;
  }

  const url = `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: toPhone,
      type: 'text',
      text: { body },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`WhatsApp send failed (${res.status}): ${errText}`);
  }
}

export function normalizeWhatsappPhone(raw: string): string {
  return raw.replace(/\D/g, '');
}

export type IncomingWhatsappText = {
  messageId: string;
  from: string;
  text: string;
};

export function parseIncomingMessages(payload: unknown): IncomingWhatsappText[] {
  const results: IncomingWhatsappText[] = [];
  const body = payload as {
    entry?: Array<{
      changes?: Array<{
        value?: {
          messages?: Array<{
            id?: string;
            from?: string;
            type?: string;
            text?: { body?: string };
          }>;
        };
      }>;
    }>;
  };

  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      for (const msg of change.value?.messages ?? []) {
        if (msg.type === 'text' && msg.id && msg.from && msg.text?.body) {
          results.push({
            messageId: msg.id,
            from: normalizeWhatsappPhone(msg.from),
            text: msg.text.body.trim(),
          });
        }
      }
    }
  }
  return results;
}

