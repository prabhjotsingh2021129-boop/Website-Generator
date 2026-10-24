import dotenv from 'dotenv';
import { z } from 'zod';

// Tests must use isolated configuration, never credentials from a developer's .env.
if (process.env.NODE_ENV !== 'test') dotenv.config();

const rawNodeEnv = process.env.NODE_ENV?.trim();
const nodeEnv = (rawNodeEnv ?? 'development') as 'development' | 'test' | 'production';

/**
 * Placeholder credentials are used only when NODE_ENV explicitly says development or
 * test. Anything else — including NODE_ENV being unset — is treated as production.
 *
 * Defaulting the other way would mean a deployed host that simply forgot the variable
 * silently fell back to a webhook secret that is published in this repository, which
 * is exactly the failure this check exists to prevent.
 */
const allowDevelopmentFallbacks = rawNodeEnv === 'development' || rawNodeEnv === 'test';
const isProduction = !allowDevelopmentFallbacks;

function parseOriginList(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(8080),
  /** Proxy hops in front of this process; must match the deployment exactly. */
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(10).default(1),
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

/**
 * Placeholder credentials that keep local development and tests runnable without a
 * populated .env. They are deliberately NOT applied in production: a production
 * process that boots on a guessable webhook secret would accept forged payment
 * events, so a missing production secret must fail startup instead.
 */
const developmentFallbacks: Record<string, string> = {
  MONGODB_URI: 'mongodb://127.0.0.1:27017/localbiz',
  FRONTEND_URL: 'http://localhost:5173',
  FIREBASE_PROJECT_ID: 'local-test',
  FIREBASE_CLIENT_EMAIL: 'local@test.dev',
  FIREBASE_PRIVATE_KEY: 'test-private-key',
  RAZORPAY_KEY_ID: 'rzp_test_xxxxx',
  RAZORPAY_KEY_SECRET: 'secret',
  RAZORPAY_WEBHOOK_SECRET: 'webhook_secret',
  RESEND_API_KEY: 're_test_placeholder',
};

/** Secrets that must come from the real environment when NODE_ENV=production. */
const requiredInProduction = Object.keys(developmentFallbacks);

function readEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function assertProductionSecrets(): void {
  const missing = requiredInProduction.filter((name) => readEnv(name) === undefined);
  if (missing.length > 0) {
    // Names only — never log or echo the values themselves.
    throw new Error(
      `Missing required production environment variables: ${missing.join(', ')}. ` +
        'Set them in the deployment environment; development placeholders are not used in production. ' +
        (rawNodeEnv === undefined
          ? 'NODE_ENV is unset, which is treated as production — set NODE_ENV=development for local work.'
          : `NODE_ENV is "${rawNodeEnv}".`),
    );
  }
}

if (isProduction) assertProductionSecrets();

function withFallback(name: string): string | undefined {
  const value = readEnv(name);
  if (value !== undefined) return value;
  return isProduction ? undefined : developmentFallbacks[name];
}

const rawEnv = {
  NODE_ENV: nodeEnv,
  PORT: process.env.PORT ?? '8080',
  TRUST_PROXY_HOPS: process.env.TRUST_PROXY_HOPS ?? '1',
  MONGODB_URI: withFallback('MONGODB_URI'),
  FRONTEND_URL: withFallback('FRONTEND_URL'),
  CORS_ORIGINS: process.env.CORS_ORIGINS,
  PRICE_PROJECT_DOWNLOAD_INR: process.env.PRICE_PROJECT_DOWNLOAD_INR ?? '499',
  FIREBASE_PROJECT_ID: withFallback('FIREBASE_PROJECT_ID'),
  FIREBASE_CLIENT_EMAIL: withFallback('FIREBASE_CLIENT_EMAIL'),
  FIREBASE_PRIVATE_KEY: withFallback('FIREBASE_PRIVATE_KEY'),
  RAZORPAY_KEY_ID: withFallback('RAZORPAY_KEY_ID'),
  RAZORPAY_KEY_SECRET: withFallback('RAZORPAY_KEY_SECRET'),
  RAZORPAY_WEBHOOK_SECRET: withFallback('RAZORPAY_WEBHOOK_SECRET'),
  RESEND_API_KEY: withFallback('RESEND_API_KEY'),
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

const parsed = envSchema.parse(rawEnv);

function buildCorsOrigins(): string[] {
  const raw = parsed.CORS_ORIGINS ?? parsed.FRONTEND_URL;
  const origins = parseOriginList(raw);
  const usesLocalhost = origins.some(
    (o) => /localhost|127\.0\.0\.1/i.test(o),
  );
  // Never widen the allowlist with localhost origins in production.
  if (!isProduction && (nodeEnv === 'development' || usesLocalhost)) {
    for (const devOrigin of ['http://localhost:5173', 'http://localhost:5174']) {
      if (!origins.includes(devOrigin)) origins.push(devOrigin);
    }
  }
  return origins;
}

export const env = {
  ...parsed,
  isProduction,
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
