import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

function normalizeEmail(value?: string | null): string {
  return (value ?? '').trim().toLowerCase();
}

function normalizePhone(value?: string | null): string {
  return (value ?? '').replace(/\D/g, '');
}

function phoneMatches(actual?: string | null, expected?: string): boolean {
  const a = normalizePhone(actual);
  const e = normalizePhone(expected);
  if (!a || !e) return false;
  return a === e || a.endsWith(e) || e.endsWith(a);
}

export function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  if (!req.auth) {
    return next(new HttpError(401, 'Unauthorized'));
  }

  const adminEmail = normalizeEmail(env.ADMIN_EMAIL);
  const adminPhone = normalizePhone(env.ADMIN_PHONE);
  if (!adminEmail && !adminPhone) {
    return next(new HttpError(500, 'Admin access is not configured'));
  }

  const isAdminByEmail = adminEmail && normalizeEmail(req.auth.email) === adminEmail;
  const isAdminByPhone = adminPhone && phoneMatches(req.auth.phone, adminPhone);
  if (!isAdminByEmail && !isAdminByPhone) {
    return next(new HttpError(403, 'Admin access required'));
  }
  next();
}
