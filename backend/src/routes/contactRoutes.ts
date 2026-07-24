import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { validateBody } from '../middleware/validate.js';
import { submitContact } from '../controllers/contactController.js';
import { submitContactSchema } from '../validators/schemas.js';

export const contactRoutes = Router();

contactRoutes.post('/public/contact', validateBody(submitContactSchema), asyncHandler(submitContact));
