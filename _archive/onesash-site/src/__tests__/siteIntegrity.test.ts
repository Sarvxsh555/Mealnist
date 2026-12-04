import { describe, expect, it } from "vitest";
import { SITE_CONFIG } from "../data/siteConfig";
import { SERVICES_DATA, getServiceBySlug } from "../data/services";
import { SOLUTIONS_DATA } from "../data/solutions";
import { WORK_ENTRIES, getWorkBySlug } from "../data/work";
import { PROCESS_STAGES } from "../data/process";

describe("OneSash Site Content & Route Integrity", () => {
  it("preserves exact verified business contact details", () => {
    expect(SITE_CONFIG.contact.email).toBe("onesash.contact@gmail.com");
    expect(SITE_CONFIG.contact.phoneDisplay).toBe("+91 99803 99557");
    expect(SITE_CONFIG.contact.whatsappDisplay).toBe("+91 89034 67843");
    expect(SITE_CONFIG.locations.map((l) => l.city)).toEqual(["Chennai", "Bangalore"]);
  });

  it("exposes all 6 services and resolves canonical and legacy slugs", () => {
    expect(SERVICES_DATA).toHaveLength(6);
    expect(getServiceBySlug("custom-software-development")?.id).toBe("custom-software");
    expect(getServiceBySlug("custom-software")?.id).toBe("custom-software");
    expect(getServiceBySlug("web-development")?.id).toBe("web-development");
    expect(getServiceBySlug("mobile-app-development")?.id).toBe("mobile-apps");
    expect(getServiceBySlug("business-automation")?.id).toBe("business-automation");
    expect(getServiceBySlug("cloud-infrastructure")?.id).toBe("cloud-infrastructure");
    expect(getServiceBySlug("software-maintenance")?.id).toBe("software-maintenance");
  });

  it("provides all 8 solution capability models with diagram nodes", () => {
    expect(SOLUTIONS_DATA).toHaveLength(8);
    for (const sol of SOLUTIONS_DATA) {
      expect(sol.diagramNodes.length).toBeGreaterThanOrEqual(3);
      expect(getServiceBySlug(sol.relatedServiceSlug)).toBeDefined();
    }
  });

  it("separates verified deployments from capability concepts cleanly", () => {
    const verified = WORK_ENTRIES.filter((w) => w.kind === "verified-system");
    const concepts = WORK_ENTRIES.filter((w) => w.kind === "capability-concept");

    expect(verified.map((v) => v.slug)).toEqual([
      "apar-crown",
      "law-throne",
      "qr-food-processing",
      "pg-management",
    ]);
    expect(concepts.length).toBeGreaterThanOrEqual(1);
    for (const item of WORK_ENTRIES) {
      expect(getWorkBySlug(item.slug)?.id).toBe(item.id);
    }
  });

  it("defines the 7-stage engineering journey cleanly", () => {
    expect(PROCESS_STAGES.map((s) => s.number)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
    ]);
  });
});
