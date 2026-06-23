import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import {
  checkoutLimiter,
  generateZipLimiter,
  globalLimiter,
  otpSendLimiter,
  otpVerifyLimiter,
} from './middleware/rateLimiter.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
    }),
  );
  app.use(morgan('dev'));

  app.use('/api/v1/payments/webhook', express.raw({ type: '*/*' }));
  app.use('/api/v1/whatsapp/webhook', express.raw({ type: '*/*' }));
  app.use(express.json({ limit: '2mb' }));

  app.use('/api', globalLimiter);
  app.use('/api/v1/auth/send-otp', otpSendLimiter);
  app.use('/api/v1/auth/verify-otp', otpVerifyLimiter);
  app.use('/api/v1/checkout/create-order', checkoutLimiter);
  app.use('/api/v1/projects/:id/generate-zip', generateZipLimiter);

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/v1', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

