import type { ServerResponse } from "node:http";
import {
  applySecurityHeaders,
  clientIp,
  getSharedStore,
  processSubscribe,
  readJsonBody,
  sendJson,
  sharedIpLimiter,
  type NodeApiRequest,
} from "../server/handlers.js";

export default async function handler(req: NodeApiRequest, res: ServerResponse): Promise<void> {
  applySecurityHeaders(res);
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, message: "Method not allowed" });
    return;
  }
  if (!sharedIpLimiter(clientIp(req))) {
    sendJson(res, 429, { ok: false, message: "Too many attempts. Try again in a few minutes." });
    return;
  }
  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === "PAYLOAD_TOO_LARGE") {
      sendJson(res, 413, { ok: false, message: "Payload too large." });
      return;
    }
    sendJson(res, 400, { ok: false, message: "Invalid request body." });
    return;
  }
  const result = await processSubscribe(body, getSharedStore());
  sendJson(res, result.status, result.payload);
}
