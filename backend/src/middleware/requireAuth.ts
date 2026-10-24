import type { NextFunction, Request, Response } from 'express';
import { getFirebaseAuth } from '../services/auth/firebaseAdmin.js';
import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

function parseBearerToken(authorization?: string): string | null {
  if (!authorization) return null;
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) return null;
  return token;
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    if (env.NODE_ENV === 'test' && req.headers['x-dev-uid']) {
      req.auth = {
        uid: String(req.headers['x-dev-uid']),
        email: (req.headers['x-dev-email'] as string | undefined) ?? null,
        emailVerified: req.headers['x-dev-email-verified'] !== 'false',
        phone: null,
        name: null,
      };
      return next();
    }

    const token = parseBearerToken(req.headers.authorization);
    if (!token) throw new HttpError(401, 'Missing bearer token');

    const decoded = await getFirebaseAuth().verifyIdToken(token, true);
    req.auth = {
      uid: decoded.uid,
      phone: decoded.phone_number ?? null,
      email: decoded.email ?? null,
      emailVerified: decoded.email_verified === true,
      name: decoded.name ?? null,
    };
    next();
  } catch (error) {
    next(new HttpError(401, 'Invalid or expired auth token', error));
  }
}

