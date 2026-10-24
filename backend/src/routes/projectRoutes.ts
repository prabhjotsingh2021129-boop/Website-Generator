import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { validateBody, validateParams, validateQuery } from '../middleware/validate.js';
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
  objectIdParamSchema,
  paginationSchema,
  updateProjectSchema,
} from '../validators/schemas.js';

export const projectRoutes = Router();

// No param schema here on purpose: existing projects can hold slugs that predate the
// current format rules (createUniqueProjectSlug enforces no minimum length), and the
// slug is only ever used as a string equality match, so rejecting it would take live
// paid sites offline for no security gain.
projectRoutes.get('/public/projects/:slug', asyncHandler(getPublicProjectBySlug));
projectRoutes.get('/projects/check-slug/:slug', requireAuth, asyncHandler(checkProjectSlug));
projectRoutes.post('/projects', requireAuth, validateBody(createProjectSchema), asyncHandler(createProject));
projectRoutes.put(
  '/projects/:id',
  requireAuth,
  validateParams(objectIdParamSchema),
  validateBody(updateProjectSchema),
  asyncHandler(updateProject),
);
projectRoutes.get(
  '/projects/:id',
  requireAuth,
  validateParams(objectIdParamSchema),
  asyncHandler(getProject),
);
projectRoutes.delete(
  '/projects/:id',
  requireAuth,
  validateParams(objectIdParamSchema),
  asyncHandler(deleteProject),
);
projectRoutes.get('/projects', requireAuth, validateQuery(paginationSchema), asyncHandler(listProjects));

