import dotenv from 'dotenv';
import { z } from 'zod';

// Tests must use isolated configuration, never credentials from a developer's .env.
if (process.env.NODE_ENV !== 'test') dotenv.config();

const nodeEnv = (process.env.NODE_ENV ?? 'development') as 'development' | 'test' | 'production';

function parseOriginList(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(8080),
  MONGODB_URI: z.string().min(1),
  /** Primary frontend URL (first entry used if you need a single canonical URL). */
  FRONTEND_URL: z.string().min(1),
  /** Optional comma-separated list; overrides FRONTEND_URL for CORS when set. */
  CORS_ORIGINS: z.string().optional(),
  PRICE_PROJECT_DOWNLOAD_INR: z.coerce.number().int().positive().default(499),
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.string().min(1),
  FIREBASE_PRIVATE_KEY: z.string().min(1),
  RAZORPAY_KEY_ID: z.string().min(1),
  RAZORPAY_KEY_SECRET: z.string().min(1),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1),
  RESEND_API_KEY: z.string().min(1),
  RESEND_FROM_EMAIL: z.string().min(1).default('LocalBiz Sites <onboarding@resend.dev>'),
  STORAGE_BUCKET: z.string().optional(),
  /** Meta WhatsApp Cloud API (optional — enables /whatsapp/webhook) */
  WHATSAPP_VERIFY_TOKEN: z.string().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
  WHATSAPP_APP_SECRET: z.string().optional(),
  /** Telegram Bot API (optional — free, no per-message cost) */
  TELEGRAM_BOT_TOKEN: z.string().optional(),
  TELEGRAM_WEBHOOK_SECRET: z.string().optional(),
  TELEGRAM_ADMIN_CHAT_ID: z.string().optional(),
  CONTACT_TO_EMAIL: z.string().email().optional(),
  ADMIN_EMAIL: z.string().email().optional(),
  ADMIN_PHONE: z.string().optional(),
  MANUAL_UPI_ID: z.string().optional(),
  MANUAL_UPI_QR_IMAGE_URL: z.string().optional(),
  ENABLE_MANUAL_QR_PAYMENTS: z.string().optional(),
});

const fallbackEnv = {
  NODE_ENV: nodeEnv,
  PORT: process.env.PORT ?? '8080',
  MONGODB_URI: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/localbiz',
  FRONTEND_URL: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  CORS_ORIGINS: process.env.CORS_ORIGINS,
  PRICE_PROJECT_DOWNLOAD_INR: process.env.PRICE_PROJECT_DOWNLOAD_INR ?? '499',
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID ?? 'local-test',
  FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL ?? 'local@test.dev',
  FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY ?? 'test-private-key',
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID ?? 'rzp_test_xxxxx',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET ?? 'secret',
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET ?? 'webhook_secret',
  RESEND_API_KEY: process.env.RESEND_API_KEY ?? 're_test_placeholder',
  RESEND_FROM_EMAIL:
    process.env.RESEND_FROM_EMAIL ?? 'LocalBiz Sites <onboarding@resend.dev>',
  STORAGE_BUCKET: process.env.STORAGE_BUCKET,
  WHATSAPP_VERIFY_TOKEN: process.env.WHATSAPP_VERIFY_TOKEN,
  WHATSAPP_ACCESS_TOKEN: process.env.WHATSAPP_ACCESS_TOKEN,
  WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID,
  WHATSAPP_APP_SECRET: process.env.WHATSAPP_APP_SECRET,
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
  TELEGRAM_WEBHOOK_SECRET: process.env.TELEGRAM_WEBHOOK_SECRET,
  TELEGRAM_ADMIN_CHAT_ID: process.env.TELEGRAM_ADMIN_CHAT_ID,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL,
  ADMIN_PHONE: process.env.ADMIN_PHONE,
  MANUAL_UPI_ID: process.env.MANUAL_UPI_ID,
  MANUAL_UPI_QR_IMAGE_URL: process.env.MANUAL_UPI_QR_IMAGE_URL,
  ENABLE_MANUAL_QR_PAYMENTS: process.env.ENABLE_MANUAL_QR_PAYMENTS,
};

const parsed = envSchema.parse(fallbackEnv);

function buildCorsOrigins(): string[] {
  const raw = parsed.CORS_ORIGINS ?? parsed.FRONTEND_URL;
  const origins = parseOriginList(raw);
  const usesLocalhost = origins.some(
    (o) => /localhost|127\.0\.0\.1/i.test(o),
  );
  if (nodeEnv === 'development' || usesLocalhost) {
    for (const devOrigin of ['http://localhost:5173', 'http://localhost:5174']) {
      if (!origins.includes(devOrigin)) origins.push(devOrigin);
    }
  }
  return origins;
}

export const env = {
  ...parsed,
  enableManualQrPayments:
    typeof parsed.ENABLE_MANUAL_QR_PAYMENTS === 'string'
      ? ['1', 'true', 'yes', 'on'].includes(parsed.ENABLE_MANUAL_QR_PAYMENTS.trim().toLowerCase())
      : false,
  corsOrigins: buildCorsOrigins(),
  /**
   * Canonical frontend origin used for generating public links.
   * Always prefer FRONTEND_URL; CORS_ORIGINS is an allowlist and may include legacy domains.
   */
  primaryFrontendUrl: parsed.FRONTEND_URL.trim().replace(/\/+$/, ''),
};

