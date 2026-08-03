import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
  adminGetProject,
  adminGetPricing,
  adminUnpublishProject,
  adminUpdatePricing,
  adminUpdateProject,
  listUsersProjectsAdmin,
} from '../controllers/adminController.js';

export const adminRoutes = Router();

adminRoutes.get('/admin/users-projects', requireAuth, requireAdmin, asyncHandler(listUsersProjectsAdmin));
adminRoutes.get('/admin/pricing', requireAuth, requireAdmin, asyncHandler(adminGetPricing));
adminRoutes.get('/admin/projects/:id', requireAuth, requireAdmin, asyncHandler(adminGetProject));
adminRoutes.put('/admin/pricing', requireAuth, requireAdmin, asyncHandler(adminUpdatePricing));
adminRoutes.patch('/admin/projects/:id', requireAuth, requireAdmin, asyncHandler(adminUpdateProject));
adminRoutes.post('/admin/projects/:id/unpublish', requireAuth, requireAdmin, asyncHandler(adminUnpublishProject));
