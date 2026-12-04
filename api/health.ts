import type { ServerResponse } from "node:http";
import { applySecurityHeaders, healthPayload, sendJson, type NodeApiRequest } from "../server/handlers.js";

export default function handler(req: NodeApiRequest, res: ServerResponse): void {
  applySecurityHeaders(res);
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    sendJson(res, 405, { ok: false, message: "Method not allowed" });
    return;
  }
  sendJson(res, 200, healthPayload());
}
