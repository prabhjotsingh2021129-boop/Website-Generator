import type { Request, Response } from 'express';
import { ProjectModel } from '../models/Project.js';
import { OrderModel } from '../models/Order.js';
import { EntitlementModel } from '../models/Entitlement.js';
import { findUserByFirebaseUid, upsertUserFromAuth } from '../services/userService.js';
import { HttpError } from '../utils/httpError.js';

export async function syncUser(req: Request, res: Response) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await upsertUserFromAuth(req.auth);
  return res.json({ user });
}

export async function me(req: Request, res: Response) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await findUserByFirebaseUid(req.auth.uid);
  if (!user) throw new HttpError(404, 'User not found');

  const [projectCount, orderCount, entitlementCount] = await Promise.all([
    ProjectModel.countDocuments({ userId: user._id }),
    OrderModel.countDocuments({ userId: user._id }),
    EntitlementModel.countDocuments({ userId: user._id, status: 'active' }),
  ]);

  return res.json({
    user,
    summary: { projectCount, orderCount, activeEntitlements: entitlementCount },
  });
}

