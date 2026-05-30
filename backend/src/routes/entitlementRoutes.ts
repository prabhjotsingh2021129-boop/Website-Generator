import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import {
  downloadProject,
  generateZip,
  getProjectEntitlement,
  myWebsites,
} from '../controllers/entitlementController.js';

export const entitlementRoutes = Router();

entitlementRoutes.get('/projects/:id/entitlement', requireAuth, asyncHandler(getProjectEntitlement));
entitlementRoutes.post('/projects/:id/generate-zip', requireAuth, asyncHandler(generateZip));
entitlementRoutes.get('/projects/:id/download', requireAuth, asyncHandler(downloadProject));
entitlementRoutes.get('/dashboard/my-websites', requireAuth, asyncHandler(myWebsites));

