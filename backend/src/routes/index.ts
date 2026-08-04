import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { projectRoutes } from './projectRoutes.js';
import { paymentRoutes } from './paymentRoutes.js';
import { entitlementRoutes } from './entitlementRoutes.js';
import { whatsappRoutes } from './whatsappRoutes.js';
import { telegramRoutes } from './telegramRoutes.js';
import { adminRoutes } from './adminRoutes.js';
import { contactRoutes } from './contactRoutes.js';
import { manualPaymentRoutes } from './manualPaymentRoutes.js';

export const apiRouter = Router();

apiRouter.use(authRoutes);
apiRouter.use(projectRoutes);
apiRouter.use(paymentRoutes);
apiRouter.use(entitlementRoutes);
apiRouter.use(whatsappRoutes);
apiRouter.use(telegramRoutes);
apiRouter.use(adminRoutes);
apiRouter.use(contactRoutes);
apiRouter.use(manualPaymentRoutes);

