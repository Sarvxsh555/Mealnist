import express from "express";
import fs from "node:fs";
import path from "node:path";
import { createRateLimiter, validateSubscribe } from "./subscribe.js";
import { SubscriberStore, forwardToWebhook } from "./store.js";

export function createApp(store = new SubscriberStore()) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  app.use(express.json({ limit: "16kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "melanist-api", webhook: Boolean(process.env.NEWSLETTER_WEBHOOK_URL) });
  });

  const limiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 8 });

  app.post("/api/subscribe", limiter, async (req, res) => {
    const v = validateSubscribe((req.body ?? {}) as Record<string, unknown>);
    if (!v.ok) {
      res.status(v.status).json({ ok: false, message: v.message });
      return;
    }
    const sub = { email: v.email, source: v.source, consentAt: new Date().toISOString() };
    try {
      const added = await store.add(sub);
      if (added) await forwardToWebhook(sub);
      res.status(added ? 201 : 200).json({ ok: true, alreadySubscribed: !added });
    } catch (err) {
      console.error("[subscribe]", err instanceof Error ? err.message : err);
      res.status(502).json({ ok: false, message: "We couldn't add you right now. Please try again shortly." });
    }
  });

  app.use("/api", (_req, res) => {
    res.status(404).json({ ok: false, message: "Not found" });
  });

  // Production: serve the built site with long-lived caching for hashed assets.
  const distDir = path.resolve(process.cwd(), "dist");
  if (process.env.NODE_ENV === "production" && fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders(res, filePath) {
          // Vite's hashed bundles never change; media keeps stable names, so cache it for a week.
          if (/[\\/]assets[\\/][^\\/]+-[A-Za-z0-9_-]{8}\.(js|css)$/.test(filePath)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (/[\\/]assets[\\/](img|audio|video)[\\/]/.test(filePath)) {
            res.setHeader("Cache-Control", "public, max-age=604800");
          } else {
            res.setHeader("Cache-Control", "public, max-age=300");
          }
        },
      })
    );
    app.get("/{*path}", (_req, res) => res.sendFile(path.join(distDir, "index.html")));
  }

  return app;
}
