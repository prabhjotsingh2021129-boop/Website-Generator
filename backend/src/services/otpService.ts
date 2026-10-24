import crypto from 'crypto';
import { env } from '../config/env.js';
import { timingSafeEqualString } from '../utils/timingSafeCompare.js';

const otpStore = new Map<
  string,
  { otp: string; expiresAt: number; attempts: number }
>();

const OTP_EXPIRY_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 3;
/**
 * Upper bound on pending codes.
 *
 * The store is process-local, so a flood of send requests would otherwise grow it
 * without limit. Note the same locality means codes do not survive a restart and are
 * not shared between instances — move this to Redis or Mongo before scaling out.
 */
const MAX_PENDING_OTPS = 10_000;

/** Drops expired entries, then the oldest ones if the store is still over capacity. */
function pruneOtpStore(): void {
  const now = Date.now();
  for (const [key, record] of otpStore) {
    if (now > record.expiresAt) otpStore.delete(key);
  }
  while (otpStore.size >= MAX_PENDING_OTPS) {
    const oldest = otpStore.keys().next();
    if (oldest.done) break;
    otpStore.delete(oldest.value);
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendOtpEmail(email: string, otp: string): Promise<void> {
  if (env.NODE_ENV === 'test') return;

  const { Resend } = await import('resend');
  const resend = new Resend(env.RESEND_API_KEY);
  const safeEmail = escapeHtml(email);

  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: email,
    subject: `${otp} is your verification code • SiteGen Pro`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SiteGen Pro Verification Code</title>
      </head>
      <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
        <div style="background-color:#0f172a;padding:40px 16px;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="max-width:500px;width:100%;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
            
            <!-- HEADER -->
            <tr>
              <td style="background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);padding:28px 32px;color:#ffffff;text-align:center;">
                <span style="display:inline-block;padding:4px 12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;margin-bottom:8px;">
                  ⚡ SiteGen Pro
                </span>
                <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;color:#ffffff;">
                  Your Verification Code
                </h1>
              </td>
            </tr>

            <!-- OTP CONTENT -->
            <tr>
              <td style="padding:32px 32px 24px;text-align:center;">
                <p style="margin:0 0 20px;color:#64748b;font-size:14px;font-weight:500;line-height:1.5;">
                  Enter the verification code below to complete sign-in for<br/>
                  <strong style="color:#0f172a;">${safeEmail}</strong>. Code expires in 10 minutes.
                </p>

                <!-- OTP BOX -->
                <div style="background:linear-gradient(135deg, #f8fafc, #f1f5f9);border:2px dashed #4f46e5;border-radius:16px;padding:20px;margin:0 auto 24px;max-width:320px;box-shadow:0 4px 12px rgba(79,70,229,0.08);">
                  <span style="font-family:monospace;font-size:36px;font-weight:900;letter-spacing:10px;color:#4f46e5;">
                    ${otp}
                  </span>
                </div>

                <p style="margin:0;color:#94a3b8;font-size:12px;font-weight:500;">
                  If you did not request this verification code, please safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:12px;font-weight:500;">
                SiteGen Pro Security System • Do not share this OTP with anyone
              </td>
            </tr>

          </table>
        </div>
      </body>
      </html>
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

  pruneOtpStore();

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

  if (!timingSafeEqualString(inputOtp.trim(), record.otp)) {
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
