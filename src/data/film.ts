import { hasImage, type ImageKey } from "./images";

/**
 * The WAKE HIM film, as data.
 *
 * Each shot is a still frame with an art-directed camera move. To swap in real
 * footage later, add `video: { mp4, webm?, poster? }` to a shot: the player
 * plays the clip for the shot's duration and falls back to the still (with its
 * camera move) if the clip fails to load. No other code needs to change.
 */

export type CameraMove =
  | "push" // slow dolly in
  | "slam" // fast punch-in (the roar)
  | "track-right" // lateral tracking, low angle
  | "track-left"
  | "rise" // camera booms up the subject
  | "tilt-down" // camera tilts down toward the leopard
  | "drift"; // barely-there hold

export type Transition = "cut" | "fade" | "wipe" | "flash" | "iris";

export interface Shot {
  image: ImageKey;
  duration: number; // seconds
  move: CameraMove;
  transition: Transition; // how this shot enters
  video?: { mp4: string; webm?: string };
  /** a moving band of raking light that reveals the embossing */
  lightSweep?: boolean;
  shake?: number; // camera shake intensity at shot start (0–1)
  particles?: "burst" | "drift";
}

export interface Scene {
  id: string;
  number: string;
  title: string;
  caption?: string;
  shots: Shot[];
  cue?: "roar" | "growl";
  cueOffset?: number; // seconds into the scene
}

export const FILM: Scene[] = [
  {
    id: "roar",
    number: "01",
    title: "The Roar",
    caption: "HE WAKES.",
    cue: "roar",
    cueOffset: 0.15,
    shots: [
      { image: "roar", duration: 2.2, move: "slam", transition: "flash", shake: 1, particles: "burst" },
      { image: "roar_close", duration: 2.4, move: "push", transition: "cut", shake: 0.45 },
    ],
  },
  {
    id: "walk",
    number: "02",
    title: "The Walk",
    caption: "HE WALKS IT OUT.",
    shots: [
      { image: "walk", duration: 3.0, move: "track-right", transition: "wipe", particles: "drift" },
      { image: "model_walk", duration: 3.6, move: "track-right", transition: "fade" },
    ],
  },
  {
    id: "jacket",
    number: "03",
    title: "The Jacket",
    caption: "LOOK CLOSER.",
    shots: [
      { image: "jacket_chest", duration: 3.2, move: "push", transition: "iris", lightSweep: true },
      { image: "rosette_macro", duration: 2.6, move: "drift", transition: "fade", lightSweep: true },
    ],
  },
  {
    id: "stare",
    number: "04",
    title: "The Stare",
    cue: "growl",
    cueOffset: 0.6,
    shots: [
      { image: "stare_sit", duration: 3.2, move: "tilt-down", transition: "fade" },
      { image: "eyes", duration: 2.6, move: "push", transition: "cut", particles: "drift" },
    ],
  },
  {
    id: "reveal",
    number: "05",
    title: "Final Reveal",
    shots: [{ image: "final", duration: 2.4, move: "rise", transition: "flash" }],
  },
];

export const FILM_DURATION = FILM.reduce(
  (t, s) => t + s.shots.reduce((a, b) => a + b.duration, 0),
  0
);

/** Every still the film needs, in order — preloaded behind the WAKE HIM ring. */
export const FILM_KEYS: ImageKey[] = [...new Set(FILM.flatMap((s) => s.shots.map((x) => x.image)))];

/**
 * If a still is missing (not generated yet, or failed to build), the film uses the
 * nearest substitute so the sequence never shows an empty frame.
 */
export const FILM_FALLBACKS: Partial<Record<ImageKey, ImageKey[]>> = {
  roar: ["roar_close", "hero_stare"],
  roar_close: ["roar", "hero_stare"],
  walk: ["story_shadow", "model_walk", "hero_stare"],
  model_walk: ["walk", "final", "hero_stare"],
  jacket_chest: ["rosette_macro", "portrait", "roar_close"],
  rosette_macro: ["jacket_chest", "rosettes_fur", "roar_close"],
  stare_sit: ["hero_stare", "eyes"],
  eyes: ["stare_sit", "hero_stare"],
  final: ["stare_sit", "model_walk", "hero_stare"],
};

export function resolveFrame(key: ImageKey): ImageKey {
  if (hasImage(key)) return key;
  return FILM_FALLBACKS[key]?.find((k) => hasImage(k)) ?? "hero_stare";
}

/** The stills actually shown (after fallbacks) — what the WAKE HIM ring buffers. */
export const FILM_FRAMES: ImageKey[] = [...new Set(FILM_KEYS.map(resolveFrame))];
