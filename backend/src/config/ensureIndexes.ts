import { UserModel } from '../models/User.js';
import { ProjectModel } from '../models/Project.js';
import { ProjectVersionModel } from '../models/ProjectVersion.js';
import { OrderModel } from '../models/Order.js';
import { PaymentModel } from '../models/Payment.js';
import { EntitlementModel } from '../models/Entitlement.js';
import { DownloadLogModel } from '../models/DownloadLog.js';
import { WhatsappSessionModel } from '../models/WhatsappSession.js';
import { TelegramSessionModel } from '../models/TelegramSession.js';
import { ManualPaymentSubmissionModel } from '../models/ManualPaymentSubmission.js';

/**
 * Ensures all schema indexes exist in MongoDB (safe to run on every server start).
 * Critical for dashboard, entitlement checks, and download queries at scale.
 */
export async function ensureIndexes(): Promise<void> {
  await Promise.all([
    UserModel.syncIndexes(),
    ProjectModel.syncIndexes(),
    ProjectVersionModel.syncIndexes(),
    OrderModel.syncIndexes(),
    PaymentModel.syncIndexes(),
    EntitlementModel.syncIndexes(),
    DownloadLogModel.syncIndexes(),
    WhatsappSessionModel.syncIndexes(),
    TelegramSessionModel.syncIndexes(),
    ManualPaymentSubmissionModel.syncIndexes(),
  ]);
  console.log('MongoDB indexes synced');
}
