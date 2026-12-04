import { describe, expect, it } from "vitest";
import { FILM, FILM_DURATION, FILM_FRAMES, FILM_KEYS } from "../data/film";
import { IMAGES, hasImage, imageInfo, type ImageKey } from "../data/images";
import { BOMBER, SIZE_GUIDE, formatPrice } from "../data/product";
import { ASSET_MANIFEST } from "../data/assetManifest";

describe("content integrity", () => {
  it("sells the Rosette Bomber at $1,280 in five sizes", () => {
    expect(BOMBER.name).toBe("Rosette Bomber");
    expect(formatPrice(BOMBER.price)).toBe("$1,280");
    expect(BOMBER.sizes).toEqual(["XS", "S", "M", "L", "XL"]);
    expect(SIZE_GUIDE.map((r) => r.size)).toEqual(BOMBER.sizes);
  });

  it("film has the five scenes with the required captions, in order", () => {
    expect(FILM.map((s) => s.title)).toEqual(["The Roar", "The Walk", "The Jacket", "The Stare", "Final Reveal"]);
    expect(FILM.map((s) => s.caption).filter(Boolean)).toEqual(["HE WAKES.", "HE WALKS IT OUT.", "LOOK CLOSER."]);
    expect(FILM.find((s) => s.id === "roar")?.cue).toBe("roar");
    expect(FILM.find((s) => s.id === "stare")?.cue).toBe("growl");
    expect(FILM_DURATION).toBeGreaterThan(18);
    expect(FILM_DURATION).toBeLessThan(40);
  });

  it("every image the film and gallery reference is a declared image with alt text", () => {
    const keys = new Set(Object.keys(IMAGES));
    for (const k of FILM_KEYS) expect(keys.has(k)).toBe(true);
    for (const g of BOMBER.gallery) {
      expect(keys.has(g.key)).toBe(true);
      expect(g.alt.length).toBeGreaterThan(10);
    }
    for (const [, v] of Object.entries(IMAGES)) expect(v.alt.length).toBeGreaterThan(10);
  });

  it("documents a source and licence for every asset group", () => {
    for (const a of ASSET_MANIFEST) {
      expect(a.source).toBeTruthy();
      expect(a.licence).toBeTruthy();
    }
  });

  it("has built manifest entries for every product, section, and resolved film slot", () => {
    const sectionKeys: ImageKey[] = [
      "hero_stare",
      "hero_stare_m",
      "story_shadow",
      "doc_rosettes",
      "doc_stare",
      "portrait",
      "full_length",
      "look_back",
      "model_walk",
      "rosette_macro",
      "jacket_chest",
      "product_cuff",
      "product_lining",
      "drop02_coat",
    ];
    const required = new Set<ImageKey>([
      ...BOMBER.gallery.map((g) => g.key),
      ...sectionKeys,
      ...FILM_FRAMES,
    ]);
    for (const key of required) {
      expect(hasImage(key)).toBe(true);
      const info = imageInfo(key)!;
      expect(info.widths.length).toBeGreaterThan(0);
    }
  });
});
