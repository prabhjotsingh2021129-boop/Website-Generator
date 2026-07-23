import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import {
  downloadProject,
  generateZip,
  getProjectEntitlement,
  myProjects,
  myWebsites,
  publishProject,
  renewProject,
} from '../controllers/entitlementController.js';

export const entitlementRoutes = Router();

entitlementRoutes.get('/projects/:id/entitlement', requireAuth, asyncHandler(getProjectEntitlement));
entitlementRoutes.post('/projects/:id/generate-zip', requireAuth, asyncHandler(generateZip));
entitlementRoutes.get('/projects/:id/download', requireAuth, asyncHandler(downloadProject));
entitlementRoutes.post('/projects/:id/download', requireAuth, asyncHandler(downloadProject));
entitlementRoutes.post('/projects/:id/publish', requireAuth, asyncHandler(publishProject));
entitlementRoutes.post('/projects/:id/renew', requireAuth, asyncHandler(renewProject));
entitlementRoutes.get('/dashboard/my-websites', requireAuth, asyncHandler(myWebsites));
entitlementRoutes.get('/dashboard/my-projects', requireAuth, asyncHandler(myProjects));
entitlementRoutes.get('/projects-dashboard/my-projects', requireAuth, asyncHandler(myProjects));

