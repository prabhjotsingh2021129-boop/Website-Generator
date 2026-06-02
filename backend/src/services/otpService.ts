import crypto from 'crypto';
import { env } from '../config/env.js';

const otpStore = new Map<
  string,
  { otp: string; expiresAt: number; attempts: number }
>();

const OTP_EXPIRY_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 3;

async function sendOtpEmail(email: string, otp: string): Promise<void> {
  if (env.NODE_ENV === 'test') return;

  const { Resend } = await import('resend');
  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: email,
    subject: `${otp} is your verification code`,
    html: `
      <div style="font-family:sans-serif;max-width:420px;margin:0 auto;padding:24px">
        <h2 style="font-size:18px;font-weight:600;margin:0 0 8px">Your verification code</h2>
        <p style="color:#555;font-size:14px;margin:0 0 24px">
          Enter this code to log in. It expires in 10 minutes.
        </p>
        <div style="background:#f4f4f4;border-radius:8px;padding:20px;text-align:center;
                    font-size:36px;font-weight:700;letter-spacing:10px;color:#111">
          ${otp}
        </div>
        <p style="color:#999;font-size:12px;margin:24px 0 0">
          If you did not request this, you can safely ignore this email.
        </p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message || 'Failed to send OTP email');
  }
}

function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString();
}

export async function sendEmailOTP(email: string): Promise<{ success: true }> {
  const key = email.toLowerCase().trim();
  const otp = generateOTP();

  otpStore.set(key, {
    otp,
    expiresAt: Date.now() + OTP_EXPIRY_MS,
    attempts: 0,
  });

  try {
    await sendOtpEmail(email, otp);
  } catch (err) {
    otpStore.delete(key);
    throw err;
  }

  return { success: true };
}

export function verifyEmailOTP(
  email: string,
  inputOtp: string,
): { valid: true } | { valid: false; reason: string } {
  const key = email.toLowerCase().trim();
  const record = otpStore.get(key);

  if (!record) {
    return { valid: false, reason: 'No OTP found. Please request a new one.' };
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(key);
    return { valid: false, reason: 'OTP has expired. Please request a new one.' };
  }

  record.attempts += 1;

  if (record.attempts > MAX_ATTEMPTS) {
    otpStore.delete(key);
    return { valid: false, reason: 'Too many wrong attempts. Please request a new OTP.' };
  }

  if (record.otp !== inputOtp.trim()) {
    const left = MAX_ATTEMPTS - record.attempts;
    return {
      valid: false,
      reason: `Incorrect OTP. ${left} attempt${left !== 1 ? 's' : ''} remaining.`,
    };
  }

  otpStore.delete(key);
  return { valid: true };
}

/** Test helper */
export function clearOtpStore(): void {
  otpStore.clear();
}

export function peekOtpForTest(email: string): string | undefined {
  if (env.NODE_ENV !== 'test') return undefined;
  return otpStore.get(email.toLowerCase().trim())?.otp;
}
