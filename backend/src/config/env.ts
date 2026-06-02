import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const nodeEnv = (process.env.NODE_ENV ?? 'development') as 'development' | 'test' | 'production';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(8080),
  MONGODB_URI: z.string().min(1),
  FRONTEND_URL: z.string().url(),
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
});

const fallbackEnv = {
  NODE_ENV: nodeEnv,
  PORT: process.env.PORT ?? '8080',
  MONGODB_URI: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/localbiz',
  FRONTEND_URL: process.env.FRONTEND_URL ?? 'http://localhost:5173',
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
};

export const env = envSchema.parse(fallbackEnv);

