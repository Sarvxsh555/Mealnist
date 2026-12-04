import express from "express";
import multer from "multer";
import path from "node:path";
import crypto from "node:crypto";
import fs from "node:fs";
import {
  MAX_FILE_SIZE_BYTES,
  createRateLimiter,
  isAllowedAttachmentFilename,
  validateEnquiryPayload,
} from "./contactValidation.js";
import { dispatchEnquiryEmail, isMailConfigured } from "./mailer.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  app.use(express.json({ limit: "256kb" }));

  // Memory-only storage ensures uploaded project briefs never touch public static directories
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_FILE_SIZE_BYTES,
      files: 1,
    },
    fileFilter: (_req, file, cb) => {
      if (!isAllowedAttachmentFilename(file.originalname)) {
        cb(new Error("Unsupported attachment file extension."));
        return;
      }
      cb(null, true);
    },
  });

  const contactLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 6,
  });

  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      ok: true,
      service: "onesash-api",
      mailConfigured: isMailConfigured(),
    });
  });

  app.post("/api/contact", contactLimiter, (req, res) => {
    upload.single("attachment")(req, res, async (uploadErr) => {
      if (uploadErr) {
        res.status(400).json({
          ok: false,
          message:
            uploadErr instanceof Error
              ? uploadErr.message
              : "Attachment upload error.",
          fieldErrors: {
            attachment:
              uploadErr instanceof Error
                ? uploadErr.message
                : "Invalid file attachment.",
          },
        });
        return;
      }

      const validation = validateEnquiryPayload(
        (req.body ?? {}) as Record<string, unknown>
      );

      if (!validation.ok) {
        res.status(validation.status).json({
          ok: false,
          message: validation.message,
          fieldErrors: validation.fieldErrors,
        });
        return;
      }

      const referenceId = `OS-${crypto
        .randomBytes(3)
        .toString("hex")
        .toUpperCase()}`;

      const outcome = await dispatchEnquiryEmail(
        validation.data,
        referenceId,
        req.file
          ? {
              originalname: req.file.originalname,
              mimetype: req.file.mimetype,
              buffer: req.file.buffer,
            }
          : undefined
      );

      if (outcome.sent) {
        res.status(200).json({
          ok: true,
          mode: "email_sent",
          referenceId,
          message:
            "Your project brief has been delivered to OneSash's engineering inbox. Our engineers will review and respond directly.",
        });
        return;
      }

      if (outcome.reason === "error") {
        res.status(502).json({
          ok: false,
          message:
            "The server encountered an email relay error. Please send your brief directly via Email or WhatsApp below.",
        });
        return;
      }

      // Honest response when server mail credentials are not yet configured in .env
      res.status(200).json({
        ok: true,
        mode: "relay_pending",
        referenceId,
        message:
          "Your project brief passed validation, but automated email credentials (SMTP or Resend) are not configured on this server environment. Use one of the pre-filled Email or WhatsApp buttons below to deliver it immediately.",
      });
    });
  });

  // In production, serve built Vite frontend and support nested route refresh
  const distDir = path.resolve(process.cwd(), "dist");
  if (process.env.NODE_ENV === "production" && fs.existsSync(distDir)) {
    app.use(express.static(distDir, { index: false }));

    app.get("/{*path}", (req, res, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  return app;
}
