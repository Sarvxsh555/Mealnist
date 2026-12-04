import type { NextFunction, Request, Response } from "express";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type SubscribeValidation =
  | { ok: true; email: string; source: string }
  | { ok: false; status: number; message: string };

export function validateSubscribe(body: Record<string, unknown>): SubscribeValidation {
  if (typeof body.company === "string" && body.company.trim() !== "") {
    // honeypot filled: pretend nothing happened to the bot
    return { ok: false, status: 400, message: "Submission rejected." };
  }
  const started = Number(body.startedAt);
  if (Number.isFinite(started) && started > 0 && Date.now() - started < 600) {
    return { ok: false, status: 400, message: "That was fast. Please try again." };
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email) return { ok: false, status: 422, message: "Enter your email address." };
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, status: 422, message: "That doesn't look like a valid email address." };
  }
  if (body.consent !== true) {
    return { ok: false, status: 422, message: "Consent is required to join the list." };
  }
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "site";
  return { ok: true, email, source };
}

/** Tiny in-memory fixed-window rate limiter (per IP). */
export function createIpLimiter({ windowMs, max }: { windowMs: number; max: number }) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (key: string): boolean => {
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.reset < now) {
      hits.set(key, { count: 1, reset: now + windowMs });
      return true;
    }
    entry.count++;
    return entry.count <= max;
  };
}

export function createRateLimiter(opts: { windowMs: number; max: number }) {
  const allow = createIpLimiter(opts);
  return (req: Request, res: Response, next: NextFunction) => {
    if (!allow(req.ip ?? "unknown")) {
      res.status(429).json({ ok: false, message: "Too many attempts. Try again in a few minutes." });
      return;
    }
    next();
  };
}
