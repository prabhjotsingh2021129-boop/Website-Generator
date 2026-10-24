import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/httpError.js';
import { isAdminConfigured, isAdminIdentity } from '../services/auth/adminIdentity.js';

export function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  if (!req.auth) {
    return next(new HttpError(401, 'Unauthorized'));
  }

  if (!isAdminConfigured()) {
    return next(new HttpError(500, 'Admin access is not configured'));
  }

  if (!isAdminIdentity(req.auth)) {
    return next(new HttpError(403, 'Admin access required'));
  }

  next();
}
