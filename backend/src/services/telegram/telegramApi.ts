import { env } from '../../config/env.js';
import { timingSafeEqualString } from '../../utils/timingSafeCompare.js';

export function isTelegramConfigured(): boolean {
  return Boolean(env.TELEGRAM_BOT_TOKEN);
}

export async function sendTelegramText(chatId: string, body: string): Promise<void> {
  if (!isTelegramConfigured()) {
    console.warn('[telegram] Not configured — would send:', { chatId, body });
    return;
  }

  const url = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: body,
      disable_web_page_preview: false,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Telegram send failed (${res.status}): ${errText}`);
  }
}

export type IncomingTelegramText = {
  messageId: string;
  chatId: string;
  text: string;
};

export function parseTelegramUpdate(payload: unknown): IncomingTelegramText | null {
  const update = payload as {
    message?: {
      message_id?: number;
      chat?: { id?: number };
      text?: string;
    };
  };

  const msg = update.message;
  if (!msg?.message_id || msg.chat?.id == null || !msg.text?.trim()) return null;

  return {
    messageId: String(msg.message_id),
    chatId: String(msg.chat.id),
    text: msg.text.trim(),
  };
}

/**
 * Verifies Telegram's `X-Telegram-Bot-Api-Secret-Token` header.
 *
 * Fails closed: an unset TELEGRAM_WEBHOOK_SECRET rejects every request rather than
 * trusting NODE_ENV, which a deployment can forget to set. The caller only reaches
 * this check once TELEGRAM_BOT_TOKEN is configured, so a real bot always needs a secret.
 */
export function verifyTelegramWebhookSecret(headerValue?: string): boolean {
  if (!env.TELEGRAM_WEBHOOK_SECRET) return false;
  return timingSafeEqualString(headerValue, env.TELEGRAM_WEBHOOK_SECRET);
}
