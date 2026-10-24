import rateLimit from 'express-rate-limit';
import type { Request } from 'express';
import { env } from '../config/env.js';

/**
 * Expands an IPv6 address and keeps only its /64 prefix.
 *
 * Residential and hosting IPv6 clients are routinely delegated an entire /64, so
 * bucketing on the full address lets an attacker rotate addresses within their own
 * prefix and reset every counter.
 */
function ipv6Prefix64(address: string): string {
  const zoneless = address.split('%')[0];
  let groups: string[];
  if (zoneless.includes('::')) {
    const [head, tail = ''] = zoneless.split('::');
    const headParts = head ? head.split(':').filter(Boolean) : [];
    const tailParts = tail ? tail.split(':').filter(Boolean) : [];
    const missing = Math.max(8 - headParts.length - tailParts.length, 0);
    groups = [...headParts, ...Array<string>(missing).fill('0'), ...tailParts];
  } else {
    groups = zoneless.split(':');
  }
  return `${groups
    .slice(0, 4)
    .map((part) => (part || '0').toLowerCase())
    .join(':')}::/64`;
}

/**
 * Builds a stable rate-limit key from the client address.
 *
 * Requires `trust proxy` to be configured on the app, otherwise every request behind
 * a load balancer reports the proxy's address and all callers share one bucket.
 */
export function clientIpKey(req: Request): string {
  const ip = req.ip;
  if (!ip) return 'unknown';
  // Express reports IPv4 clients as IPv4-mapped IPv6 on dual-stack sockets.
  const raw = ip.startsWith('::ffff:') ? ip.slice('::ffff:'.length) : ip;
  return raw.includes(':') ? ipv6Prefix64(raw) : raw;
}

/** Normalises the account identifier so casing or padding cannot open a fresh bucket. */
function identifierKey(req: Request): string {
  const body = req.body as { email?: unknown; phone?: unknown } | undefined;
  const raw =
    (typeof body?.email === 'string' && body.email) ||
    (typeof body?.phone === 'string' && body.phone) ||
    '';
  return raw.trim().toLowerCase();
}

function limiter(windowMinutes: number, max: number, message: string) {
  return rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max,
    message: { error: message },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => `${clientIpKey(req)}_${identifierKey(req)}`,
  });
}

function ipLimiter(windowMinutes: number, max: number, message: string) {
  return rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max,
    message: { error: message },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: clientIpKey,
  });
}

/** Per-address cap: stops one host from enumerating OTPs across many accounts. */
export const otpSendIpLimiter = ipLimiter(
  15,
  10,
  'Too many OTP requests from this network. Please wait 15 minutes.',
);

export const otpSendLimiter = limiter(
  15,
  3,
  'Too many OTP requests. Please wait 15 minutes.',
);

export const otpVerifyIpLimiter = ipLimiter(
  10,
  20,
  'Too many verification attempts from this network. Please wait.',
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
  keyGenerator: clientIpKey,
});

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  // Builder/edit flows can trigger many API calls in a short window.
  // Keep protection, but avoid blocking normal authenticated usage.
  max: env.NODE_ENV === 'development' ? 2000 : 600,
  message: { error: 'Too many requests. Please slow down.' },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientIpKey,
});
