import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { projectRoutes } from './projectRoutes.js';
import { paymentRoutes } from './paymentRoutes.js';
import { entitlementRoutes } from './entitlementRoutes.js';

export const apiRouter = Router();

apiRouter.use(authRoutes);
apiRouter.use(projectRoutes);
apiRouter.use(paymentRoutes);
apiRouter.use(entitlementRoutes);

