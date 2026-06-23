/** Public Telegram bot link — safe to expose in the frontend. */
export const TELEGRAM_BOT_USERNAME =
  import.meta.env.VITE_TELEGRAM_BOT_USERNAME ?? 'siteGenerationBot';

export const TELEGRAM_BOT_URL = `https://t.me/${TELEGRAM_BOT_USERNAME}`;

export const TELEGRAM_BOT_DISPLAY_NAME = `@${TELEGRAM_BOT_USERNAME}`;
