/**
 * Source and licence for every external or generated asset in public/assets.
 * Rendered on /credits and mirrored in ASSETS.md.
 */

export interface AssetRecord {
  files: string;
  kind: "Generated image" | "Photograph" | "Sound" | "Font" | "Procedural";
  source: string;
  sourceUrl?: string;
  creator: string;
  licence: string;
  licenceUrl?: string;
  notes: string;
}

const ZIMAGE = {
  kind: "Generated image" as const,
  source: "Z-Image-Turbo (Tongyi-MAI), run on the free Hugging Face Space",
  sourceUrl: "https://huggingface.co/spaces/Tongyi-MAI/Z-Image-Turbo",
  creator: "Generated for MELANIST; art direction & prompts by the MELANIST build",
  licence: "Model weights: Apache-2.0. Outputs owned by the generator; no third-party rights claimed.",
  licenceUrl: "https://huggingface.co/Tongyi-MAI/Z-Image-Turbo",
};

const GEMINI_IMG = {
  kind: "Generated image" as const,
  source: "Gemini Image Generation (using hero_stare & roar as studio lighting references)",
  creator: "Generated for MELANIST; art direction & prompts by the MELANIST build",
  licence: "Generated campaign visualisations for MELANIST; no third-party rights claimed.",
};

export const ASSET_MANIFEST: AssetRecord[] = [
  {
    ...ZIMAGE,
    files: "hero_stare, roar, roar_close",
    notes:
      "Synthetic campaign imagery of a melanistic leopard in a crimson studio. Not photographs of a real animal; labelled as campaign imagery, never as documentary.",
  },
  {
    ...GEMINI_IMG,
    files: "hero_stare_m, eyes, story_shadow, rosettes_fur",
    notes:
      "Synthetic campaign imagery of a melanistic leopard in a crimson studio, matched to the hero_stare lighting reference. Not photographs of a real animal.",
  },
  {
    ...GEMINI_IMG,
    files: "model_walk, jacket_chest, portrait, full_length, look_back",
    notes:
      "Synthetic fashion imagery (with detail/yoke crops derived from portrait and product_back). The Rosette Bomber is a concept garment; these are visualisations, not photographs of a manufactured sample. Replace with a real shoot before selling.",
  },
  {
    ...GEMINI_IMG,
    files: "product_front, product_back, product_lining, product_cuff, rosette_macro, drop02_coat",
    notes:
      "Synthetic product visualisations generated from one locked garment description (with drop02_coat derived from rosette_macro). Replace with real product photography of the production sample before launch.",
  },
  {
    files: "doc_stare",
    kind: "Photograph",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tryst_with_Black_Panther.jpg",
    creator: "Darshan Ganapathy",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    notes: "Wild black panther photographed in Kabini. Used only in the factual 1 IN 10 section.",
  },
  {
    files: "doc_rosettes",
    kind: "Photograph",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Melanistic_leopard_at_Tadoba.jpg",
    creator: "Atul.rewild",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    notes: "Wild melanistic leopard photographed in Tadoba National Park, rosettes visible in daylight. Used in the factual 1 IN 10 section.",
  },
  {
    files: "audio/roar.mp3, audio/growl.mp3",
    kind: "Sound",
    source: "Freesound #439280 “angry-tiger”, mirrored on Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:439280_schots_angry-tiger.wav",
    creator: "schots",
    licence: "CC0 1.0 (public domain dedication)",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    notes:
      "A captive big cat (tiger) growling and snarling. No licensed leopard-specific roar was available for free, so this big-cat recording was trimmed, slowed ~14–22% and filtered for the roar and the growl. Swap for a licensed leopard recording when available.",
  },
  {
    files: "Studio ambience, whoosh and impact sounds",
    kind: "Procedural",
    source: "Synthesised live in the browser with the Web Audio API (src/lib/audio.ts)",
    creator: "MELANIST build",
    licence: "Original code, no samples",
    notes: "Room tone, sub-bass swell and transition whooshes are generated, not downloaded.",
  },
  {
    files: "Anton, Familjen Grotesk, Azeret Mono",
    kind: "Font",
    source: "Google Fonts",
    sourceUrl: "https://fonts.google.com",
    creator: "Vernon Adams; Familjen; Displaay",
    licence: "SIL Open Font License 1.1",
    licenceUrl: "https://openfontlicense.org",
    notes: "Loaded from Google Fonts with display=swap.",
  },
];
