import type { Request, Response, NextFunction } from "express";

export interface ValidatedEnquiry {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  serviceRequired: string;
  projectOverview: string;
  estimatedBudget: string;
  expectedTimeline: string;
  referenceLinks: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedEnquiry }
  | {
      ok: false;
      status: number;
      message: string;
      fieldErrors?: Record<string, string>;
    };

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".md",
  ".png",
  ".jpg",
  ".jpeg",
];

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export function validateEnquiryPayload(
  body: Record<string, unknown>
): ValidationResult {
  const honeypot = cleanStr(body.honeypot, 100);
  if (honeypot.length > 0) {
    return {
      ok: false,
      status: 400,
      message: "Submission rejected by spam filter.",
    };
  }

  const startedAtRaw = Number(body.startedAt);
  if (Number.isFinite(startedAtRaw) && startedAtRaw > 0) {
    const elapsedMs = Date.now() - startedAtRaw;
    if (elapsedMs >= 0 && elapsedMs < 800) {
      return {
        ok: false,
        status: 400,
        message: "Form submitted too rapidly. Please review your brief and try again.",
      };
    }
  }

  const fullName = cleanStr(body.fullName, 120);
  const businessEmail = cleanStr(body.businessEmail, 160);
  const phoneNumber = cleanStr(body.phoneNumber, 40);
  const companyName = cleanStr(body.companyName, 160);
  const serviceRequired = cleanStr(body.serviceRequired, 120) || "Custom Software Development";
  const projectOverview = cleanStr(body.projectOverview, 5000);
  const estimatedBudget = cleanStr(body.estimatedBudget, 120);
  const expectedTimeline = cleanStr(body.expectedTimeline, 120);
  const referenceLinks = cleanStr(body.referenceLinks, 1000);

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
    fieldErrors.businessEmail = "Please enter a valid business email address.";
  }

  if (phoneNumber && !/^[+\d\s()-]{7,25}$/.test(phoneNumber)) {
    fieldErrors.phoneNumber = "Please enter a valid phone number.";
  }

  if (companyName.length < 2) {
    fieldErrors.companyName = "Please enter your company or project name.";
  }

  if (projectOverview.length < 20) {
    fieldErrors.projectOverview =
      "Please share a short project overview (at least 20 characters).";
  }

  if (referenceLinks) {
    const tokens = referenceLinks
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    const hasInvalidUrl = tokens.some((token) => {
      try {
        const parsed = new URL(
          token.startsWith("http://") || token.startsWith("https://")
            ? token
            : `https://${token}`
        );
        return !parsed.hostname.includes(".");
      } catch {
        return true;
      }
    });
    if (hasInvalidUrl) {
      fieldErrors.referenceLinks = "Please provide valid URLs.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      status: 400,
      message: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      fullName,
      businessEmail,
      phoneNumber,
      companyName,
      serviceRequired,
      projectOverview,
      estimatedBudget,
      expectedTimeline,
      referenceLinks,
    },
  };
}

export function isAllowedAttachmentFilename(filename: string): boolean {
  const lower = filename.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function createRateLimiter(options: { windowMs: number; maxRequests: number }) {
  const buckets = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const cutoff = now - options.windowMs;

    const recent = (buckets.get(ip) || []).filter((ts) => ts > cutoff);
    if (recent.length >= options.maxRequests) {
      res.status(429).json({
        ok: false,
        message:
          "Too many submission attempts from this connection. Please wait a few minutes or reach us via email or WhatsApp.",
      });
      return;
    }

    recent.push(now);
    buckets.set(ip, recent);
    next();
  };
}
