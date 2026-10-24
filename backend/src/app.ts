import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import {
  checkoutLimiter,
  globalLimiter,
  otpSendIpLimiter,
  otpSendLimiter,
  otpVerifyIpLimiter,
  otpVerifyLimiter,
} from './middleware/rateLimiter.js';

export function createApp() {
  const app = express();

  // Render/Vercel terminate TLS one hop in front of this process. Without this the
  // rate limiters see the proxy's address for every request and bucket all callers
  // together. Keep the hop count exact: trusting more hops than exist lets a client
  // spoof X-Forwarded-For and evade the limiters entirely.
  app.set('trust proxy', env.TRUST_PROXY_HOPS);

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
  app.use(morgan(env.isProduction ? 'combined' : 'dev'));

  app.use('/api/v1/payments/webhook', express.raw({ type: '*/*' }));
  app.use('/api/v1/whatsapp/webhook', express.raw({ type: '*/*' }));
  app.use(express.json({ limit: '2mb' }));

  app.use('/api', globalLimiter);
  app.use('/api/v1/auth/send-otp', otpSendIpLimiter, otpSendLimiter);
  app.use('/api/v1/auth/verify-otp', otpVerifyIpLimiter, otpVerifyLimiter);
  app.use('/api/v1/checkout/create-order', checkoutLimiter);

  app.get('/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/v1', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
