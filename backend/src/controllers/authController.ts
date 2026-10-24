import crypto from 'crypto';
import type { Request, Response } from 'express';
import { ProjectModel } from '../models/Project.js';
import { OrderModel } from '../models/Order.js';
import { EntitlementModel } from '../models/Entitlement.js';
import { getFirebaseAuth } from '../services/auth/firebaseAdmin.js';
import { sendEmailOTP, verifyEmailOTP } from '../services/otpService.js';
import { findUserByFirebaseUid, upsertUserFromAuth } from '../services/userService.js';
import { isAdminIdentity } from '../services/auth/adminIdentity.js';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailUid(email: string): string {
  const normalized = email.toLowerCase().trim();
  const hash = crypto.createHash('sha256').update(normalized).digest('hex').slice(0, 28);
  return `email_${hash}`;
}

export async function sendOtp(req: Request, res: Response) {
  const { email } = req.body as { email?: string };

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'A valid email address is required.' });
  }

  try {
    await sendEmailOTP(email);
    return res.json({ message: 'OTP sent to your email.' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[send-otp]', message);
    const clientMessage =
      env.NODE_ENV === 'development'
        ? message
        : 'Could not send OTP. Please try again.';
    return res.status(500).json({ error: clientMessage });
  }
}

export async function verifyOtp(req: Request, res: Response) {
  const { email, otp } = req.body as { email?: string; otp?: string };

  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required.' });
  }

  const result = verifyEmailOTP(email, otp);
  if (!result.valid) {
    return res.status(400).json({ error: result.reason });
  }

  try {
    const uid = emailUid(email);
    const auth = getFirebaseAuth();

    const normalizedEmail = email.toLowerCase().trim();
    try {
      const existing = await auth.getUser(uid);
      // Receiving the code proves control of the inbox; record it so downstream
      // checks that require a verified address (admin matching) work for OTP users.
      if (!existing.emailVerified) {
        await auth.updateUser(uid, { emailVerified: true });
      }
    } catch {
      await auth.createUser({ uid, email: normalizedEmail, emailVerified: true });
    }

    const customToken = await auth.createCustomToken(uid);
    return res.json({ token: customToken });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[verify-otp firebase]', message);
    return res.status(500).json({ error: 'Authentication error. Please try again.' });
  }
}

export async function syncUser(req: Request, res: Response) {
  if (!req.auth) throw new HttpError(401, 'Unauthorized');
  const user = await upsertUserFromAuth(req.auth);
  return res.json({ user, isAdmin: isAdminIdentity(req.auth) });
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
    isAdmin: isAdminIdentity(req.auth),
    summary: { projectCount, orderCount, activeEntitlements: entitlementCount },
  });
}

