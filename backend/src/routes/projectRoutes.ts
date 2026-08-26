import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import {
  checkProjectSlug,
  createProject,
  deleteProject,
  getPublicProjectBySlug,
  getProject,
  listProjects,
  updateProject,
} from '../controllers/projectController.js';
import {
  createProjectSchema,
  paginationSchema,
  updateProjectSchema,
} from '../validators/schemas.js';

export const projectRoutes = Router();

projectRoutes.get('/public/projects/:slug', asyncHandler(getPublicProjectBySlug));
projectRoutes.get('/projects/check-slug/:slug', requireAuth, asyncHandler(checkProjectSlug));
projectRoutes.post('/projects', requireAuth, validateBody(createProjectSchema), asyncHandler(createProject));
projectRoutes.put('/projects/:id', requireAuth, validateBody(updateProjectSchema), asyncHandler(updateProject));
projectRoutes.get('/projects/:id', requireAuth, asyncHandler(getProject));
projectRoutes.delete('/projects/:id', requireAuth, asyncHandler(deleteProject));
projectRoutes.get('/projects', requireAuth, validateQuery(paginationSchema), asyncHandler(listProjects));

