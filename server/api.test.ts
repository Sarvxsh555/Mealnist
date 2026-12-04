import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { createApp } from "./app";
import { SubscriberStore } from "./store";
import { validateSubscribe } from "./subscribe";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "melanist-test-"));
const app = createApp(new SubscriberStore(dir));

afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

describe("validateSubscribe", () => {
  it("rejects missing, malformed and non-consented emails", () => {
    expect(validateSubscribe({}).ok).toBe(false);
    expect(validateSubscribe({ email: "nope", consent: true }).ok).toBe(false);
    expect(validateSubscribe({ email: "a@b.co" }).ok).toBe(false);
  });
  it("rejects the honeypot", () => {
    expect(validateSubscribe({ email: "a@b.co", consent: true, company: "Acme" }).ok).toBe(false);
  });
  it("normalises valid emails", () => {
    const v = validateSubscribe({ email: "  Jane@Example.COM ", consent: true });
    expect(v.ok && v.email).toBe("jane@example.com");
  });
});

describe("POST /api/subscribe", () => {
  it("stores a new subscriber and reports duplicates", async () => {
    const first = await request(app).post("/api/subscribe").send({ email: "leo@example.com", consent: true });
    expect(first.status).toBe(201);
    expect(first.body).toMatchObject({ ok: true, alreadySubscribed: false });

    const again = await request(app).post("/api/subscribe").send({ email: "LEO@example.com", consent: true });
    expect(again.status).toBe(200);
    expect(again.body.alreadySubscribed).toBe(true);

    const saved = JSON.parse(fs.readFileSync(path.join(dir, "subscribers.json"), "utf8"));
    expect(saved).toHaveLength(1);
  });

  it("returns 422 with a readable message for bad input", async () => {
    const res = await request(app).post("/api/subscribe").send({ email: "bad", consent: true });
    expect(res.status).toBe(422);
    expect(res.body.message).toMatch(/valid email/i);
  });

  it("serves a health check", async () => {
    const res = await request(app).get("/api/health");
    expect(res.body.ok).toBe(true);
  });
});
