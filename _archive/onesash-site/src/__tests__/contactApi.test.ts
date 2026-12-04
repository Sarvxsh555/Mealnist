// @vitest-environment node
import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../server/app.js";

describe("OneSash Contact & Health API", () => {
  const app = createApp();

  it("returns health status without exposing secrets", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.service).toBe("onesash-api");
    expect(typeof res.body.mailConfigured).toBe("boolean");
  });

  it("rejects empty or invalid payloads with field errors", async () => {
    const res = await request(app).post("/api/contact").send({
      fullName: "A",
      businessEmail: "not-an-email",
      companyName: "",
      projectOverview: "Too short",
    });

    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(res.body.fieldErrors).toBeDefined();
    expect(res.body.fieldErrors.fullName).toBeTruthy();
    expect(res.body.fieldErrors.businessEmail).toBeTruthy();
    expect(res.body.fieldErrors.companyName).toBeTruthy();
    expect(res.body.fieldErrors.projectOverview).toBeTruthy();
  });

  it("blocks submissions trapped by the honeypot field", async () => {
    const res = await request(app).post("/api/contact").send({
      fullName: "Bot User",
      businessEmail: "bot@example.com",
      companyName: "Spam Co",
      projectOverview: "Valid length message that tries to bypass validation cleanly.",
      honeypot: "http://spam.invalid",
    });

    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  it("rejects unsupported attachment file extensions", async () => {
    const res = await request(app)
      .post("/api/contact")
      .field("fullName", "Karthik R")
      .field("businessEmail", "karthik@example.com")
      .field("companyName", "Example Ops")
      .field("serviceRequired", "Custom Software Development")
      .field("projectOverview", "We need a custom inventory and invoicing workflow for two branches.")
      .attach("attachment", Buffer.from("echo test"), {
        filename: "payload.exe",
        contentType: "application/octet-stream",
      });

    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  it("validates clean enquiries with safe PDF buffer attachment and reports honest relay state", async () => {
    const res = await request(app)
      .post("/api/contact")
      .field("fullName", "Karthik R")
      .field("businessEmail", "karthik@example.com")
      .field("phoneNumber", "+91 98765 43210")
      .field("companyName", "Example Ops")
      .field("serviceRequired", "Custom Software Development")
      .field(
        "projectOverview",
        "We need a custom inventory and invoicing workflow connecting our Chennai and Bengaluru warehouses."
      )
      .attach("attachment", Buffer.from("%PDF-1.4\nSample brief"), {
        filename: "requirements.pdf",
        contentType: "application/pdf",
      });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(["email_sent", "relay_pending"]).toContain(res.body.mode);
    expect(res.body.referenceId).toMatch(/^OS-[A-F0-9]{6}$/);
  });
});
