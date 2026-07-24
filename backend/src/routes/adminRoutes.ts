import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
  adminUnpublishProject,
  adminUpdateProject,
  listUsersProjectsAdmin,
} from '../controllers/adminController.js';

export const adminRoutes = Router();

adminRoutes.get('/admin/users-projects', requireAuth, requireAdmin, asyncHandler(listUsersProjectsAdmin));
adminRoutes.patch('/admin/projects/:id', requireAuth, requireAdmin, asyncHandler(adminUpdateProject));
adminRoutes.post('/admin/projects/:id/unpublish', requireAuth, requireAdmin, asyncHandler(adminUnpublishProject));
