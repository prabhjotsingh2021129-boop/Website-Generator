import { env } from '../../config/env.js';
import { sendTelegramText } from '../telegram/telegramApi.js';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  const { Resend } = await import('resend');
  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to,
    subject,
    html,
  });
  if (error) throw new Error(error.message || 'Failed to send email');
}

export async function notifyAdminManualPaymentSubmitted(params: {
  userNameOrEmail: string;
  projectName: string;
  projectId: string;
  amountInr: number;
  durationYears: 1 | 2 | 5;
  utr?: string;
  screenshotUrl: string;
}): Promise<void> {
  const toEmail = env.CONTACT_TO_EMAIL ?? env.ADMIN_EMAIL;
  if (!toEmail) return;
  const safe = {
    user: escapeHtml(params.userNameOrEmail),
    project: escapeHtml(params.projectName),
    projectId: escapeHtml(params.projectId),
    amountInr: escapeHtml(String(params.amountInr)),
    durationYears: escapeHtml(String(params.durationYears)),
    utr: escapeHtml(params.utr || ''),
  };
  const adminUrl = `${env.primaryFrontendUrl}/admin`;
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#0f172a">
      <h2>Manual QR Payment Submitted</h2>
      <p>A user has submitted a UPI QR payment for verification.</p>
      <ul>
        <li><strong>User:</strong> ${safe.user}</li>
        <li><strong>Project:</strong> ${safe.project} (${safe.projectId})</li>
        <li><strong>Amount:</strong> INR ${safe.amountInr}</li>
        <li><strong>Duration:</strong> ${safe.durationYears} year(s)</li>
        <li><strong>UTR:</strong> ${safe.utr || 'Not provided by user'}</li>
      </ul>
      <p>
        <a href="${adminUrl}" target="_blank" rel="noreferrer">Open Admin Panel</a>
      </p>
      <p>
        Screenshot proof:
        <a href="${params.screenshotUrl}" target="_blank" rel="noreferrer">View Screenshot</a>
      </p>
    </div>
  `;
  await sendEmail(toEmail, `Manual Payment Submitted • ${safe.project}`, html);

  if (env.TELEGRAM_ADMIN_CHAT_ID) {
    await sendTelegramText(
      env.TELEGRAM_ADMIN_CHAT_ID,
      `Manual QR Payment Submitted\nUser: ${params.userNameOrEmail}\nProject: ${params.projectName}\nAmount: INR ${params.amountInr}\nDuration: ${params.durationYears}y\nUTR: ${params.utr || 'Not provided'}\nOpen Admin: ${adminUrl}`,
    );
  }
}

export async function notifyUserManualPaymentApproved(params: {
  toEmail: string;
  userNameOrEmail: string;
  projectName: string;
  liveUrl: string;
  durationYears: 1 | 2 | 5;
  amountInr: number;
}): Promise<void> {
  const safe = {
    user: escapeHtml(params.userNameOrEmail),
    project: escapeHtml(params.projectName),
    liveUrl: escapeHtml(params.liveUrl),
    durationYears: escapeHtml(String(params.durationYears)),
    amountInr: escapeHtml(String(params.amountInr)),
  };
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
      <h2>Your project payment is approved</h2>
      <p>Hello ${safe.user},</p>
      <p>Your manual UPI payment for <strong>${safe.project}</strong> has been verified by admin.</p>
      <ul>
        <li><strong>Amount:</strong> INR ${safe.amountInr}</li>
        <li><strong>Plan:</strong> ${safe.durationYears} year(s)</li>
      </ul>
      <p>Your project is now live:</p>
      <p><a href="${params.liveUrl}" target="_blank" rel="noreferrer">${safe.liveUrl}</a></p>
      <p>Thank you for using SiteGen Pro.</p>
    </div>
  `;
  await sendEmail(params.toEmail, `Project Approved & Live • ${safe.project}`, html);
}

export async function notifyUserManualPaymentRejected(params: {
  toEmail: string;
  userNameOrEmail: string;
  projectName: string;
  rejectionReason?: string;
}): Promise<void> {
  const safe = {
    user: escapeHtml(params.userNameOrEmail),
    project: escapeHtml(params.projectName),
    rejectionReason: escapeHtml(params.rejectionReason ?? ''),
  };
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
      <h2>Payment verification rejected</h2>
      <p>Hello ${safe.user},</p>
      <p>Your manual payment proof for <strong>${safe.project}</strong> was rejected during admin verification.</p>
      ${
        safe.rejectionReason
          ? `<p><strong>Reason:</strong> ${safe.rejectionReason}</p>`
          : ''
      }
      <p>Please upload correct payment proof (screenshot and optional UTR) and submit again.</p>
    </div>
  `;
  await sendEmail(params.toEmail, `Payment Proof Rejected • ${safe.project}`, html);
}
