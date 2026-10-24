import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction) {
  next(new HttpError(404, 'Route not found'));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.issues,
    });
  }
  if (err instanceof HttpError) {
    // `details` regularly carries the underlying provider error (Firebase, Mongoose).
    // Log it, but never serialise it to the caller outside development.
    if (err.details !== undefined) {
      console.error(`[${err.statusCode}] ${err.message}`, err.details);
    }
    return res.status(err.statusCode).json({
      message: err.message,
      ...(env.NODE_ENV === 'development' && err.details !== undefined
        ? { details: err.details }
        : {}),
    });
  }
  console.error(err);
  return res.status(500).json({ message: 'Internal server error' });
}
