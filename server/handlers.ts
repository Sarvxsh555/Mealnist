import type { IncomingMessage, ServerResponse } from "node:http";
import { SubscriberStore, forwardToWebhook } from "./store.js";
import { createIpLimiter, validateSubscribe } from "./subscribe.js";

export const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export function applySecurityHeaders(res: ServerResponse): void {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(k, v);
  }
}

export function healthPayload() {
  return { ok: true, service: "melanist-api", webhook: Boolean(process.env.NEWSLETTER_WEBHOOK_URL) };
}

export async function processSubscribe(
  body: Record<string, unknown>,
  store: SubscriberStore
): Promise<{ status: number; payload: Record<string, unknown> }> {
  const v = validateSubscribe(body);
  if (!v.ok) {
    return { status: v.status, payload: { ok: false, message: v.message } };
  }
  const sub = { email: v.email, source: v.source, consentAt: new Date().toISOString() };
  try {
    const added = await store.add(sub);
    if (added) await forwardToWebhook(sub);
    return { status: added ? 201 : 200, payload: { ok: true, alreadySubscribed: !added } };
  } catch (err) {
    console.error("[subscribe]", err instanceof Error ? err.message : err);
    return {
      status: 502,
      payload: { ok: false, message: "We couldn't add you right now. Please try again shortly." },
    };
  }
}

const MAX_BODY_BYTES = 16 * 1024;

export type NodeApiRequest = IncomingMessage & { body?: unknown };

export function clientIp(req: IncomingMessage): string {
  const fwd = req.headers["x-forwarded-for"];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd?.split(",")[0]?.trim();
  return raw || req.socket?.remoteAddress || "unknown";
}

export async function readJsonBody(req: NodeApiRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === "string") {
    try {
      const parsed: unknown = JSON.parse(req.body);
      return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
    chunks.push(buf);
  }
  if (!chunks.length) return {};
  try {
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

let cachedStore: SubscriberStore | null = null;

export function getSharedStore(): SubscriberStore {
  if (!cachedStore) cachedStore = new SubscriberStore();
  return cachedStore;
}

export const sharedIpLimiter = createIpLimiter({ windowMs: 10 * 60 * 1000, max: 8 });
