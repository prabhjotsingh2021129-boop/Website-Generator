import type { NextFunction, Request, Response } from 'express';
import type { AnyZodObject, ZodTypeAny } from 'zod';

export function validateBody(schema: AnyZodObject | ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.body = schema.parse(req.body);
    next();
  };
}

export function validateQuery(schema: AnyZodObject | ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.query = schema.parse(req.query);
    next();
  };
}

/**
 * Validates route parameters before they reach a controller.
 *
 * Without this an unparsable id reaches Mongoose and surfaces as a CastError 500
 * instead of a 400, which both leaks internal detail and hides real failures.
 * Mutates in place rather than reassigning so this keeps working if Express 5, where
 * `req.params` is an accessor without a setter, is adopted later.
 */
export function validateParams(schema: AnyZodObject | ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    Object.assign(req.params, schema.parse(req.params));
    next();
  };
}
