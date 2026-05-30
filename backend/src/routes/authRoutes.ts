import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { me, syncUser } from '../controllers/authController.js';

export const authRoutes = Router();

authRoutes.post('/auth/sync-user', requireAuth, asyncHandler(syncUser));
authRoutes.get('/me', requireAuth, asyncHandler(me));

