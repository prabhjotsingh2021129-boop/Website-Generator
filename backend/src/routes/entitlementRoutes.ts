import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { validateParams } from '../middleware/validate.js';
import { objectIdParamSchema } from '../validators/schemas.js';
import {
  getProjectEntitlement,
  myProjects,
  myWebsites,
  publishProject,
  renewProject,
} from '../controllers/entitlementController.js';

export const entitlementRoutes = Router();

entitlementRoutes.get(
  '/projects/:id/entitlement',
  requireAuth,
  validateParams(objectIdParamSchema),
  asyncHandler(getProjectEntitlement),
);
entitlementRoutes.post(
  '/projects/:id/publish',
  requireAuth,
  validateParams(objectIdParamSchema),
  asyncHandler(publishProject),
);
entitlementRoutes.post(
  '/projects/:id/renew',
  requireAuth,
  validateParams(objectIdParamSchema),
  asyncHandler(renewProject),
);
entitlementRoutes.get('/dashboard/my-websites', requireAuth, asyncHandler(myWebsites));
entitlementRoutes.get('/dashboard/my-projects', requireAuth, asyncHandler(myProjects));
entitlementRoutes.get('/projects-dashboard/my-projects', requireAuth, asyncHandler(myProjects));

