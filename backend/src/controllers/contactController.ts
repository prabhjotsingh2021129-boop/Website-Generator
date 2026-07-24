import type { Request, Response } from 'express';
import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';
import { sendTelegramText } from '../services/telegram/telegramApi.js';

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  subject: string;
  message: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendContactEmail(payload: ContactPayload, to: string): Promise<void> {
  const { Resend } = await import('resend');
  const resend = new Resend(env.RESEND_API_KEY);
  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    phone: escapeHtml(payload.phone),
    businessType: escapeHtml(payload.businessType),
    subject: escapeHtml(payload.subject),
    message: escapeHtml(payload.message),
  };
  const receivedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const initial = (safe.name || 'C').charAt(0).toUpperCase();

  const { error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to,
    replyTo: payload.email,
    subject: `[New Lead] ${payload.subject} — ${safe.name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Business Lead</title>
      </head>
      <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
        <div style="background-color:#0f172a;padding:40px 16px;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="max-width:640px;width:100%;margin:0 auto;background-color:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
            
            <!-- HEADER BANNER -->
            <tr>
              <td style="background:linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);padding:32px 36px;color:#ffffff;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <span style="display:inline-block;padding:4px 12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border-radius:20px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;margin-bottom:12px;">
                        ⚡ SiteGen Pro • New Lead
                      </span>
                      <h1 style="margin:0;font-size:26px;font-weight:900;letter-spacing:-0.02em;color:#ffffff;">
                        ${safe.subject}
                      </h1>
                      <p style="margin:6px 0 0;font-size:14px;color:rgba(255,255,255,0.85);font-weight:500;">
                        Submitted on ${escapeHtml(receivedAt)}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- SENDER IDENTIFIER CARD -->
            <tr>
              <td style="padding:32px 36px 20px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:20px;">
                  <tr>
                    <td width="56" valign="top">
                      <div style="width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg, #4f46e5, #ec4899);color:#ffffff;font-size:22px;font-weight:800;line-height:48px;text-align:center;box-shadow:0 8px 16px rgba(79,70,229,0.3);">
                        ${initial}
                      </div>
                    </td>
                    <td valign="center" style="padding-left:12px;">
                      <h3 style="margin:0;font-size:18px;font-weight:800;color:#0f172a;">
                        ${safe.name}
                      </h3>
                      <p style="margin:4px 0 0;font-size:13px;color:#64748b;font-weight:500;">
                        Category: <strong style="color:#4f46e5;text-transform:capitalize;">${safe.businessType}</strong>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- LEAD DETAILS TABLE -->
            <tr>
              <td style="padding:0 36px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;border-collapse:collapse;">
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;width:140px;">
                      Email Address
                    </td>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;">
                      <a href="mailto:${safe.email}" style="color:#4f46e5;text-decoration:none;background:#e0e7ff;padding:4px 10px;border-radius:6px;">
                        ${safe.email}
                      </a>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                      Phone Number
                    </td>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;">
                      <a href="tel:${safe.phone}" style="color:#0f172a;text-decoration:none;background:#f1f5f9;padding:4px 10px;border-radius:6px;">
                        ${safe.phone}
                      </a>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;color:#64748b;font-weight:600;">
                      Business Vertical
                    </td>
                    <td style="padding:12px 0;border-bottom:1px solid #f1f5f9;font-weight:700;color:#0f172a;text-transform:capitalize;">
                      ${safe.businessType}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- MESSAGE BOX -->
            <tr>
              <td style="padding:0 36px 32px;">
                <div style="background:#f8fafc;border-left:4px solid #4f46e5;border-top:1px solid #e2e8f0;border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;border-radius:0 14px 14px 0;padding:20px;">
                  <p style="margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#4f46e5;">
                    CUSTOMER MESSAGE
                  </p>
                  <div style="font-size:15px;line-height:1.7;color:#1e293b;white-space:pre-wrap;font-weight:500;">
                    ${safe.message}
                  </div>
                </div>
              </td>
            </tr>

            <!-- DIRECT ACTION BUTTONS -->
            <tr>
              <td style="padding:0 36px 36px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td align="center">
                      <a href="mailto:${safe.email}?subject=Re:%20${encodeURIComponent(payload.subject)}" style="display:inline-block;padding:14px 32px;background:linear-gradient(45deg, #4f46e5, #ec4899);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;border-radius:30px;box-shadow:0 10px 20px -5px rgba(79,70,229,0.4);">
                        Reply to Lead via Email →
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="padding:20px 36px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:12px;font-weight:500;">
                SiteGen Pro Automated Notification System • Reply directly to this email to reach <strong>${safe.name}</strong>.
              </td>
            </tr>

          </table>
        </div>
      </body>
      </html>
    `,
  });

  if (error) {
    throw new Error(error.message || 'Failed to send contact email');
  }
}

export async function submitContact(req: Request, res: Response) {
  const payload = req.body as ContactPayload;
  const toEmail = env.CONTACT_TO_EMAIL ?? env.ADMIN_EMAIL;
  if (!toEmail) {
    throw new HttpError(500, 'Contact email destination is not configured');
  }

  await sendContactEmail(payload, toEmail);

  if (env.TELEGRAM_ADMIN_CHAT_ID) {
    const text =
      `New Contact Lead\n` +
      `Name: ${payload.name}\n` +
      `Email: ${payload.email}\n` +
      `Phone: ${payload.phone}\n` +
      `Business: ${payload.businessType}\n` +
      `Subject: ${payload.subject}\n` +
      `Message: ${payload.message}`;
    await sendTelegramText(env.TELEGRAM_ADMIN_CHAT_ID, text);
  }

  res.json({ ok: true });
}
