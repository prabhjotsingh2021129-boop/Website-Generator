import rateLimit from 'express-rate-limit';

function limiter(windowMinutes: number, max: number, message: string) {
  return rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max,
    message: { error: message },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      const identifier =
        (typeof req.body?.email === 'string' && req.body.email) ||
        (typeof req.body?.phone === 'string' && req.body.phone) ||
        '';
      return `${req.ip}_${identifier}`;
    },
  });
}

export const otpSendLimiter = limiter(
  15,
  3,
  'Too many OTP requests. Please wait 15 minutes.',
);

export const otpVerifyLimiter = limiter(
  10,
  5,
  'Too many verification attempts. Please wait.',
);

export const checkoutLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { error: 'Too many payment requests. Try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

export const generateZipLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { error: 'Too many generation requests. Try again in an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  // Builder/edit flows can trigger many API calls in a short window.
  // Keep protection, but avoid blocking normal authenticated usage.
  max: process.env.NODE_ENV === 'development' ? 2000 : 600,
  message: { error: 'Too many requests. Please slow down.' },
  standardHeaders: true,
  legacyHeaders: false,
});
