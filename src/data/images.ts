import generated from "./images.generated.json";

/**
 * Every image the site uses, with a focal point (object-position) so that
 * 16:9 frames recompose sensibly on portrait phones instead of just shrinking.
 * Source/licence for every file lives in src/data/assetManifest.ts.
 */
export const IMAGES = {
  hero_stare: { focus: "50% 30%", alt: "A black leopard stands in a crimson studio, staring straight into the camera with amber eyes." },
  hero_stare_m: { focus: "50% 30%", alt: "A black leopard faces the camera in a crimson studio." },
  roar: { focus: "52% 35%", alt: "The black leopard roars at the camera, fangs bared." },
  roar_close: { focus: "50% 45%", alt: "Extreme close-up of the leopard's snarl: fangs, whiskers, amber eyes." },
  walk: { focus: "50% 55%", alt: "Low-angle shot of the black leopard walking across the crimson studio floor." },
  model_walk: { focus: "58% 18%", alt: "A model in the Rosette Bomber walks beside the black leopard." },
  jacket_chest: { focus: "50% 45%", alt: "Close-up of the bomber's chest: embossed rosettes appear in hard raking light." },
  stare_sit: { focus: "50% 55%", alt: "The leopard sits beside the model and stares directly into the camera." },
  eyes: { focus: "50% 50%", alt: "Macro of the leopard's amber eyes." },
  final: { focus: "50% 40%", alt: "The model in the Rosette Bomber stands over the black leopard in the crimson studio." },
  product_front: { focus: "50% 50%", alt: "Rosette Bomber, front view." },
  product_back: { focus: "50% 50%", alt: "Rosette Bomber, back view." },
  product_lining: { focus: "50% 50%", alt: "Rosette Bomber quilted lining." },
  product_cuff: { focus: "50% 50%", alt: "Rosette Bomber cuff and zip." },
  rosette_macro: { focus: "50% 50%", alt: "Embossed rosettes on black lambskin." },
  portrait: { focus: "50% 15%", alt: "Editorial portrait in the Rosette Bomber." },
  full_length: { focus: "50% 18%", alt: "Full-length look in the Rosette Bomber." },
  look_back: { focus: "50% 35%", alt: "The Rosette Bomber from behind, rosettes catching the top light." },
  story_shadow: { focus: "60% 45%", alt: "A black leopard half-lit in darkness, rosettes showing where the light falls." },
  rosettes_fur: { focus: "50% 50%", alt: "Black fur with hidden rosettes revealed by raking light." },
  drop02_coat: { focus: "50% 45%", alt: "A sliver of hard light catches embossed black lambskin rosettes in deep crimson shadow: Drop 02." },
  doc_stare: { focus: "40% 55%", alt: "Documentary photograph of a wild black panther standing beside a jungle tree trunk, staring into the camera." },
  doc_rosettes: { focus: "50% 50%", alt: "Documentary photograph of a wild melanistic leopard in Tadoba National Park, its dark rosettes visible in daylight." },
} as const;

export type ImageKey = keyof typeof IMAGES;

interface GeneratedEntry {
  w: number;
  h: number;
  widths: number[];
  lqip: string;
}

const MANIFEST = generated as Record<string, GeneratedEntry | undefined>;

export function imageInfo(key: ImageKey): GeneratedEntry | undefined {
  return MANIFEST[key];
}

export function srcSet(key: ImageKey, ext: "avif" | "webp"): string | undefined {
  const info = MANIFEST[key];
  if (!info) return undefined;
  return info.widths.map((w) => `/assets/img/${key}-${w}.${ext} ${w}w`).join(", ");
}

/** A single URL near the requested width (used for preloading & canvas work). */
export function imageUrl(key: ImageKey, target = 1600, ext: "avif" | "webp" = "webp"): string | undefined {
  const info = MANIFEST[key];
  if (!info) return undefined;
  const w = info.widths.find((x) => x >= target) ?? info.widths[info.widths.length - 1];
  return `/assets/img/${key}-${w}.${ext}`;
}

export function hasImage(key: ImageKey): boolean {
  return Boolean(MANIFEST[key]);
}
