import nodemailer from "nodemailer";
import type { ValidatedEnquiry } from "./contactValidation.js";

export interface UploadedAttachment {
  originalname: string;
  mimetype: string;
  buffer: Buffer;
}

export interface DispatchOutcome {
  sent: boolean;
  provider?: "smtp" | "resend";
  reason?: "unconfigured" | "error";
  errorMessage?: string;
}

export function isMailConfigured(): boolean {
  const hasSmtp = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  return hasSmtp || hasResend;
}

function buildEmailText(enquiry: ValidatedEnquiry, referenceId: string): string {
  return [
    `New Project Enquiry — ${referenceId}`,
    `======================================`,
    `Full Name:         ${enquiry.fullName}`,
    `Business Email:    ${enquiry.businessEmail}`,
    `Phone Number:      ${enquiry.phoneNumber || "Not provided"}`,
    `Company Name:      ${enquiry.companyName}`,
    `Service Required:  ${enquiry.serviceRequired}`,
    `Estimated Budget:  ${enquiry.estimatedBudget || "Not specified"}`,
    `Expected Timeline: ${enquiry.expectedTimeline || "Not specified"}`,
    `Reference Links:   ${enquiry.referenceLinks || "None"}`,
    ``,
    `Project Overview:`,
    enquiry.projectOverview,
  ].join("\n");
}

export async function dispatchEnquiryEmail(
  enquiry: ValidatedEnquiry,
  referenceId: string,
  attachment?: UploadedAttachment
): Promise<DispatchOutcome> {
  const recipient = process.env.CONTACT_RECIPIENT || "onesash.contact@gmail.com";
  const subject = `[OneSash Enquiry ${referenceId}] ${enquiry.serviceRequired} — ${enquiry.companyName}`;
  const textBody = buildEmailText(enquiry, referenceId);

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const secure = process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: recipient,
        replyTo: enquiry.businessEmail,
        subject,
        text: textBody,
        attachments: attachment
          ? [
              {
                filename: attachment.originalname,
                content: attachment.buffer,
                contentType: attachment.mimetype,
              },
            ]
          : undefined,
      });

      return { sent: true, provider: "smtp" };
    } catch (err) {
      return {
        sent: false,
        reason: "error",
        errorMessage: err instanceof Error ? err.message : "SMTP dispatch failed",
      };
    }
  }

  if (process.env.RESEND_API_KEY) {
    try {
      const fromAddress =
        process.env.RESEND_FROM || "OneSash Studio <onboarding@resend.dev>";

      const payload: Record<string, unknown> = {
        from: fromAddress,
        to: [recipient],
        reply_to: enquiry.businessEmail,
        subject,
        text: textBody,
      };

      if (attachment) {
        payload.attachments = [
          {
            filename: attachment.originalname,
            content: attachment.buffer.toString("base64"),
          },
        ];
      }

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        return { sent: false, reason: "error", errorMessage: msg };
      }

      return { sent: true, provider: "resend" };
    } catch (err) {
      return {
        sent: false,
        reason: "error",
        errorMessage: err instanceof Error ? err.message : "Resend dispatch failed",
      };
    }
  }

  return { sent: false, reason: "unconfigured" };
}
