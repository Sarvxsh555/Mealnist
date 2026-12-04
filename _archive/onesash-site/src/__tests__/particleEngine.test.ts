import { describe, expect, it, vi, beforeEach } from "vitest";
import {
  HeroParticleEngine,
  PHILOSOPHY_WORDS,
} from "../components/InteractiveHero/particleEngine";

describe("HeroParticleEngine lifecycle & responsiveness", () => {
  beforeEach(() => {
    // Provide minimal stub for document.createElement("canvas") in node environment
    if (typeof document === "undefined") {
      vi.stubGlobal("document", {
        createElement: () => ({
          width: 0,
          height: 0,
          getContext: () => ({
            clearRect: () => {},
            measureText: () => ({ width: 200 }),
            fillText: () => {},
            getImageData: () => ({
              data: new Uint8ClampedArray(100 * 100 * 4).fill(255),
            }),
          }),
        }),
      });
    }
  });

  it("initializes ambient particles bounded to viewport size", () => {
    const engine = new HeroParticleEngine();
    engine.resize(390, 844, 2);
    const mobileSnap = engine.getSnapshot();

    const desktopEngine = new HeroParticleEngine();
    desktopEngine.resize(1440, 900, 1);
    const desktopSnap = desktopEngine.getSnapshot();

    expect(mobileSnap.phase).toBe("idle");
    expect(mobileSnap.activeWord).toBe("BUILD");
    expect(mobileSnap.activeParticleCount).toBeLessThan(
      desktopSnap.activeParticleCount
    );
  });

  it("progresses through emission, exploration, formation, and dissolution cleanly", () => {
    const engine = new HeroParticleEngine();
    engine.resize(1280, 720, 1);
    engine.startHold();

    expect(engine.getSnapshot().phase).toBe("emitting");

    // Simulate holding across 1.2s
    for (let i = 0; i < 40; i++) {
      engine.step(0.03);
    }
    expect(engine.getSnapshot().phase).toBe("forming");
    expect(engine.getSnapshot().activeParticleCount).toBeGreaterThan(72);

    // Release hold and advance through release & dissolution
    engine.endHold();
    for (let i = 0; i < 90; i++) {
      engine.step(0.04);
    }
    expect(["dissolving", "idle"]).toContain(engine.getSnapshot().phase);
  });

  it("cycles cleanly through all four OneSash philosophy words", () => {
    const engine = new HeroParticleEngine();
    engine.resize(1280, 720, 1);

    PHILOSOPHY_WORDS.forEach((word, index) => {
      engine.selectWord(index, true);
      expect(engine.getActiveWord()).toBe(word);
    });
  });
});
