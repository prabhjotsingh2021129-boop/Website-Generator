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

  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const initial = (safe.user || 'U').charAt(0).toUpperCase();
  const adminUrl = `${env.primaryFrontendUrl}/admin`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Manual QR Payment Submitted</title>
    </head>
    <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
      <div style="background-color:#0f172a;padding:40px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="max-width:640px;width:100%;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
          
          <!-- HEADER BANNER -->
          <tr>
            <td style="background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);padding:32px 36px;color:#ffffff;">
              <span style="display:inline-block;padding:4px 12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;margin-bottom:12px;">
                ⚡ ACTION REQUIRED • MANUAL PAYMENT REVIEW
              </span>
              <h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:-0.02em;color:#ffffff;">
                Manual QR Payment Submitted
              </h1>
              <p style="margin:6px 0 0;font-size:14px;color:rgba(255,255,255,0.85);font-weight:500;">
                Submitted on ${escapeHtml(receivedAt)}
              </p>
            </td>
          </tr>

          <!-- USER IDENTIFIER CARD -->
          <tr>
            <td style="padding:28px 36px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:20px;">
                <tr>
                  <td width="54" valign="top">
                    <div style="width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg, #4f46e5, #a855f7);color:#ffffff;font-size:20px;font-weight:800;line-height:46px;text-align:center;box-shadow:0 8px 16px rgba(79,70,229,0.3);">
                      ${initial}
                    </div>
                  </td>
                  <td valign="center" style="padding-left:12px;">
                    <h3 style="margin:0;font-size:17px;font-weight:800;color:#0f172a;">
                      ${safe.user}
                    </h3>
                    <p style="margin:4px 0 0;font-size:13px;color:#64748b;font-weight:500;">
                      Project: <strong style="color:#4f46e5;">${safe.project}</strong>
                    </p>
                  </td>
                  <td align="right" valign="center">
                    <span style="display:inline-block;padding:4px 10px;background:#fef3c7;border:1px solid #fde68a;border-radius:20px;font-size:11px;font-weight:800;color:#d97706;">
                      Pending Review
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- PAYMENT DETAILS TABLE -->
          <tr>
            <td style="padding:0 36px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;border-collapse:collapse;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;width:150px;">
                    Amount Paid
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:800;color:#10b981;font-size:16px;">
                    ₹${safe.amountInr} INR
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                    Plan Duration
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;color:#0f172a;">
                    ${safe.durationYears} Year(s) Access
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                    UTR / Ref No.
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;">
                    <span style="font-family:monospace;background:#f1f5f9;padding:4px 10px;border-radius:6px;color:#1e40af;font-size:13px;letter-spacing:0.05em;">
                      ${safe.utr || 'Not provided'}
                    </span>
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                    Project ID
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:600;color:#64748b;font-size:13px;">
                    ${safe.projectId}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ACTION BUTTONS SECTION -->
          <tr>
            <td style="padding:0 36px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding-bottom:12px;">
                    <a href="${adminUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:14px 32px;background:linear-gradient(45deg, #4f46e5, #7c3aed);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;border-radius:30px;box-shadow:0 10px 20px -5px rgba(79,70,229,0.4);">
                      Open Admin Console →
                    </a>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <a href="${params.screenshotUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:10px 20px;background:#f1f5f9;color:#475569;font-size:13px;font-weight:700;text-decoration:none;border-radius:20px;border:1px solid #e2e8f0;">
                      🖼 View Payment Screenshot Proof
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:20px 36px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:12px;font-weight:500;">
              SiteGen Pro Admin Verification System • Confidential Internal Notification
            </td>
          </tr>

        </table>
      </div>
    </body>
    </html>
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
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Payment Approved & Website Published</title>
    </head>
    <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
      <div style="background-color:#0f172a;padding:40px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="max-width:640px;width:100%;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
          
          <!-- HEADER BANNER -->
          <tr>
            <td style="background:linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%);padding:32px 36px;color:#ffffff;">
              <span style="display:inline-block;padding:4px 12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;margin-bottom:12px;">
                🎉 PAYMENT VERIFIED • SITE IS LIVE
              </span>
              <h1 style="margin:0;font-size:25px;font-weight:900;letter-spacing:-0.02em;color:#ffffff;">
                Your Website is Now Published!
              </h1>
              <p style="margin:6px 0 0;font-size:14px;color:rgba(255,255,255,0.9);font-weight:500;">
                Payment for <strong>${safe.project}</strong> has been approved by admin.
              </p>
            </td>
          </tr>

          <!-- USER GREETING & CONFIRMATION CARD -->
          <tr>
            <td style="padding:28px 36px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:16px;padding:20px;">
                <tr>
                  <td width="48" valign="top">
                    <div style="width:40px;height:40px;border-radius:12px;background:#10b981;color:#ffffff;font-size:20px;font-weight:900;line-height:40px;text-align:center;box-shadow:0 6px 14px rgba(16,185,129,0.3);">
                      ✓
                    </div>
                  </td>
                  <td valign="center" style="padding-left:12px;">
                    <h3 style="margin:0;font-size:16px;font-weight:800;color:#065f46;">
                      Hello ${safe.user},
                    </h3>
                    <p style="margin:4px 0 0;font-size:13px;color:#047857;font-weight:500;line-height:1.5;">
                      Your manual UPI payment was verified. Your live link and custom domain access are activated!
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- SUMMARY TABLE -->
          <tr>
            <td style="padding:0 36px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;border-collapse:collapse;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;width:140px;">
                    Project Name
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:800;color:#0f172a;">
                    ${safe.project}
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                    Amount Verified
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:800;color:#10b981;">
                    ₹${safe.amountInr} INR
                  </td>
                </tr>

                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                    Active Plan
                  </td>
                  <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;color:#0f172a;">
                    ${safe.durationYears} Year(s) Access Unlocked
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- MAIN CTA BUTTON -->
          <tr>
            <td style="padding:0 36px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <a href="${params.liveUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:16px 36px;background:linear-gradient(45deg, #10b981, #059669);color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;border-radius:30px;box-shadow:0 10px 24px -5px rgba(16,185,129,0.4);">
                      Visit Your Live Website 🚀
                    </a>
                  </td>
                </tr>
              </table>

              <!-- CLICKABLE URL BOX -->
              <div style="margin-top:16px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:12px;padding:12px;text-align:center;">
                <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.05em;">
                  Your Live Website Link
                </p>
                <a href="${params.liveUrl}" target="_blank" rel="noreferrer" style="font-family:monospace;font-size:13px;font-weight:700;color:#4f46e5;text-decoration:none;word-break:break-all;">
                  ${safe.liveUrl}
                </a>
              </div>
            </td>
          </tr>

          <!-- INCLUDED BENEFITS -->
          <tr>
            <td style="padding:0 36px 32px;">
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px 20px;">
                <p style="margin:0 0 10px;font-size:12px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.05em;">
                  Included with Your Active Plan
                </p>
                <p style="margin:4px 0;font-size:13px;color:#334155;font-weight:600;">
                  ✓ High-Resolution Dynamic QR Code & Digital vCard
                </p>
                <p style="margin:4px 0;font-size:13px;color:#334155;font-weight:600;">
                  ✓ Instant Re-publishing & Project Editor Access
                </p>
                <p style="margin:4px 0;font-size:13px;color:#334155;font-weight:600;">
                  ✓ Fast Global CDN Hosting & SEO Optimization
                </p>
              </div>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:20px 36px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:12px;font-weight:500;">
              Thank you for choosing <strong>SiteGen Pro</strong> • Empowering Local Business Presence
            </td>
          </tr>

        </table>
      </div>
    </body>
    </html>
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

  const reSubmitUrl = `${env.primaryFrontendUrl}/dashboard/my-projects`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Payment Proof Rejected</title>
    </head>
    <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
      <div style="background-color:#0f172a;padding:40px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="max-width:640px;width:100%;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
          
          <!-- HEADER BANNER -->
          <tr>
            <td style="background:linear-gradient(135deg, #dc2626 0%, #e11d48 50%, #f43f5e 100%);padding:32px 36px;color:#ffffff;">
              <span style="display:inline-block;padding:4px 12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;margin-bottom:12px;">
                ⚠️ PAYMENT VERIFICATION UPDATE
              </span>
              <h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:-0.02em;color:#ffffff;">
                Payment Proof Declined
              </h1>
              <p style="margin:6px 0 0;font-size:14px;color:rgba(255,255,255,0.9);font-weight:500;">
                Verification for <strong>${safe.project}</strong> was not approved.
              </p>
            </td>
          </tr>

          <!-- REJECTION ALERT BOX -->
          <tr>
            <td style="padding:28px 36px 20px;">
              <div style="background:#fef2f2;border-left:4px solid #ef4444;border-top:1px solid #fecaca;border-right:1px solid #fecaca;border-bottom:1px solid #fecaca;border-radius:0 14px 14px 0;padding:20px;">
                <p style="margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#991b1b;">
                  REASON FOR REJECTION
                </p>
                <div style="font-size:15px;line-height:1.6;color:#7f1d1d;font-weight:700;">
                  ${safe.rejectionReason || 'The uploaded payment screenshot or UTR number could not be matched with our bank records.'}
                </div>
              </div>
            </td>
          </tr>

          <!-- INSTRUCTIONS -->
          <tr>
            <td style="padding:0 36px 24px;">
              <h3 style="margin:0 0 12px;font-size:16px;font-weight:800;color:#0f172a;">
                How to Resolve & Re-submit:
              </h3>
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px 20px;">
                <p style="margin:6px 0;font-size:13px;color:#334155;font-weight:600;">
                  1. Open your UPI app (GPay, PhonePe, Paytm) and ensure transaction is completed.
                </p>
                <p style="margin:6px 0;font-size:13px;color:#334155;font-weight:600;">
                  2. Take a clear screenshot displaying the 12-digit UTR / UPI Ref Number.
                </p>
                <p style="margin:6px 0;font-size:13px;color:#334155;font-weight:600;">
                  3. Re-upload proof via your SiteGen Pro dashboard.
                </p>
              </div>
            </td>
          </tr>

          <!-- RE-SUBMIT CTA BUTTON -->
          <tr>
            <td style="padding:0 36px 36px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <a href="${reSubmitUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:14px 32px;background:linear-gradient(45deg, #4f46e5, #7c3aed);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;border-radius:30px;box-shadow:0 10px 20px -5px rgba(79,70,229,0.4);">
                      Re-submit Payment Proof →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:20px 36px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:12px;font-weight:500;">
              Need assistance? Reply directly to this email or contact support@sitegenpro.com
            </td>
          </tr>

        </table>
      </div>
    </body>
    </html>
  `;

  await sendEmail(params.toEmail, `Payment Proof Rejected • ${safe.project}`, html);
}
