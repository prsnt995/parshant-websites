import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

export interface ContactEmailPayload {
  name: string;
  companyName?: string;
  email: string;
  phone?: string;
  country?: string;
  projectType: string;
  productRequirements?: string;
  estimatedQuantity?: string;
  description: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Send email notification directly to site owner when a visitor submits a business inquiry.
 */
export async function sendContactNotificationEmail(payload: ContactEmailPayload) {
  const {
    name,
    companyName,
    email,
    phone,
    country,
    projectType,
    productRequirements,
    estimatedQuantity,
    description,
  } = payload;
  const targetEmail = process.env.NOTIFICATION_EMAIL || siteConfig.email;

  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpUser && smtpPass && !smtpPass.startsWith("your_")) {
    try {
      const cleanPass = smtpPass.replace(/\s+/g, "");

      const transportConfig = smtpHost.includes("gmail")
        ? {
            service: "gmail",
            auth: {
              user: smtpUser,
              pass: cleanPass,
            },
          }
        : {
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: {
              user: smtpUser,
              pass: cleanPass,
            },
          };

      const transporter = nodemailer.createTransport(transportConfig);

      const safeName = escapeHtml(name);
      const safeCompany = escapeHtml(companyName || "Not provided");
      const safeEmail = escapeHtml(email);
      const safePhone = escapeHtml(phone || "Not provided");
      const safeCountry = escapeHtml(country || "Not provided");
      const safeCategory = escapeHtml(projectType);
      const safeRequirements = escapeHtml(productRequirements || "Not specified");
      const safeQuantity = escapeHtml(estimatedQuantity || "Not specified");
      const safeDescription = escapeHtml(description);

      const mailOptions = {
        from: `"${siteConfig.name} Website" <${smtpUser}>`,
        to: targetEmail,
        replyTo: `"${name}" <${email}>`,
        subject: `New Business Inquiry: ${companyName ? `${companyName} — ` : ""}${name} (${projectType})`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; border: 1px solid #E5E7EB; border-radius: 14px; background-color: #FFFFFF;">
            <div style="border-bottom: 2px solid #3899DA; padding-bottom: 16px; margin-bottom: 24px;">
              <h2 style="color: #17212D; margin: 0 0 6px 0; font-size: 22px;">New B2B Partnership Inquiry</h2>
              <p style="color: #626C78; margin: 0; font-size: 14px;">Submitted from the ${siteConfig.name} corporate website.</p>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600; width: 170px;">Full Name:</td>
                <td style="padding: 8px 0; color: #17212D; font-weight: 500;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Company Name:</td>
                <td style="padding: 8px 0; color: #17212D; font-weight: 500;">${safeCompany}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Business Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #3899DA; text-decoration: none; font-weight: 500;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Phone Number:</td>
                <td style="padding: 8px 0; color: #17212D;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Country:</td>
                <td style="padding: 8px 0; color: #17212D;">${safeCountry}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Business Category:</td>
                <td style="padding: 8px 0;"><span style="background: #EAF4FB; color: #3899DA; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: 600;">${safeCategory}</span></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Product Requirements:</td>
                <td style="padding: 8px 0; color: #17212D;">${safeRequirements}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #626C78; font-weight: 600;">Est. Order Quantity:</td>
                <td style="padding: 8px 0; color: #17212D;">${safeQuantity}</td>
              </tr>
            </table>

            <div style="margin-bottom: 24px;">
              <h3 style="color: #17212D; font-size: 15px; margin: 0 0 8px 0;">Message:</h3>
              <div style="background-color: #F9FAFB; padding: 16px; border-left: 4px solid #3899DA; border-radius: 6px; color: #17212D; line-height: 1.6; white-space: pre-wrap;">${safeDescription}</div>
            </div>

            <div style="border-top: 1px solid #E5E7EB; padding-top: 16px; font-size: 12px; color: #626C78; text-align: center;">
              Reply directly to this email to respond to <strong>${safeName}</strong> (${safeEmail}).
            </div>
          </div>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log(`[Email Success] Direct message sent to ${targetEmail} (Message ID: ${info.messageId})`);
      return { sent: true, messageId: info.messageId };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "SMTP send failed";
      console.error("[Email Error] Failed to send notification email:", errorMsg);
      return { sent: false, error: errorMsg };
    }
  } else {
    console.warn(`[Email Warning] SMTP credentials missing or invalid in .env.local`);
    return { sent: false, error: "SMTP credentials not configured" };
  }
}
