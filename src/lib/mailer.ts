import { Resend } from "resend";
import nodemailer from "nodemailer";
import { DailyReportData } from "@/types/report";

export async function sendDailyBriefingEmail(report: DailyReportData): Promise<{ success: boolean; message: string }> {
  // Check for Resend API Key (with priority for mail-api-key without viewing .env directly)
  const resendApiKey =
    process.env["mail-api-key"] ||
    process.env.MAIL_API_KEY ||
    process.env.RESEND_API_KEY;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const reportUrl = `${appUrl}/report/${report.id}`;
  const targetEmail = process.env.EMAIL_TO || process.env.SMTP_USER;

  const topHeadlinesHtml = report.executiveBrief
    .map(
      (b) => `
      <div style="margin-bottom: 14px; padding-bottom: 14px; border-bottom: 1px solid #e5e5e0;">
        <span style="display: inline-block; font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; background: #cbe896; color: #2d4013; text-transform: uppercase;">
          ${b.label}
        </span>
        <h3 style="margin: 6px 0 4px 0; font-size: 15px; color: #191919; font-weight: 600;">${b.headline}</h3>
        <p style="margin: 0; font-size: 13px; color: #524d43; line-height: 1.45;">${b.explanation}</p>
      </div>
    `
    )
    .join("");

  const emailHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${report.title}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #fffffc; padding: 24px; color: #191919; margin: 0;">
        <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border: 1px solid #beb7a4; border-radius: 8px; padding: 24px;">
          
          <div style="border-bottom: 1px solid #beb7a4; padding-bottom: 14px; margin-bottom: 18px;">
            <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #736d62; margin: 0 0 4px 0; font-family: monospace;">Daily Dispatch</p>
            <h1 style="font-size: 20px; font-weight: 700; margin: 0; color: #191919;">The Daily Signal</h1>
            <p style="font-size: 11px; color: #8c8577; margin: 4px 0 0 0;">${report.reportDate} • Asia/Kolkata</p>
          </div>

          <div style="background-color: rgba(203, 232, 150, 0.25); border-left: 3px solid #ff7f11; padding: 12px 16px; border-radius: 0 4px 4px 0; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #191919;">
              <strong>Executive Summary:</strong> ${report.summary}
            </p>
          </div>

          <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: #736d62; margin: 0 0 12px 0;">Top Signals</h2>
          <div>${topHeadlinesHtml}</div>

          <div style="margin-top: 24px; text-align: center;">
            <a href="${reportUrl}" style="display: inline-block; background-color: #191919; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 13px; padding: 10px 22px; border-radius: 6px;">
              Open Full Briefing →
            </a>
          </div>

          <div style="margin-top: 28px; padding-top: 14px; border-top: 1px solid #e5e5e0; text-align: center; font-size: 11px; color: #8c8577;">
            The Daily Signal • Plain, direct personal intelligence
          </div>

        </div>
      </body>
    </html>
  `;

  // 1. Preferred method: Resend API
  if (resendApiKey && resendApiKey.trim().length > 0) {
    try {
      const resend = new Resend(resendApiKey.trim());
      // In Resend sandbox mode, if targetEmail is not set, Resend automatically delivers to the registered account email
      const toRecipient = targetEmail && targetEmail.includes("@") ? targetEmail : "delivered@resend.dev";

      const { data, error } = await resend.emails.send({
        from: "The Daily Signal <onboarding@resend.dev>",
        to: [toRecipient],
        subject: `The Daily Signal — Briefing for ${report.reportDate}`,
        html: emailHtml,
      });

      if (error) {
        return { success: false, message: `Resend error: ${error.message}` };
      }

      return {
        success: true,
        message: `Email sent via Resend (ID: ${data?.id}) to ${toRecipient}`,
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      return { success: false, message: `Resend dispatch failed: ${errorMsg}` };
    }
  }

  // 2. Fallback method: SMTP (if configured)
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpUser && smtpPass && targetEmail) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"The Daily Signal" <${smtpUser}>`,
        to: targetEmail,
        subject: `The Daily Signal — Briefing for ${report.reportDate}`,
        html: emailHtml,
      });

      return { success: true, message: `Email dispatched via SMTP to ${targetEmail}` };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      return { success: false, message: `SMTP dispatch failed: ${errorMsg}` };
    }
  }

  return {
    success: false,
    message: "No email service configured. Please provide 'mail-api-key' for Resend or SMTP credentials.",
  };
}
