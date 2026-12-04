# Asset manifest

Every image and sound in `public/assets/`, where it came from, and its licence.
The same information is rendered on the site at `/credits` (from `src/data/assetManifest.ts`).

## How the imagery was made (no paid services)

| Need | Approach | Cost |
| --- | --- | --- |
| Photoreal leopard / campaign / product stills | **Z-Image-Turbo** (Tongyi-MAI, Apache-2.0 weights) on its free Hugging Face Space via `gradio_client` | Free (ZeroGPU daily quota; a free HF account raises it) |
| Documentary black-leopard photos | **Unsplash** (Unsplash License) | Free |
| Roar / growl | **Freesound #439280 by schots**, CC0, via Wikimedia Commons | Free |
| Room tone, whooshes, sub-bass hit | Synthesised in the browser (Web Audio API) | — |
| Video | Not used. No free, licensable, on-brief footage or free image-to-video generation was available. The film is built from stills with art-directed camera moves, transitions, shake, particles and light sweeps, and accepts real clips per shot later (see README). | — |

Options checked and rejected: Pollinations' anonymous endpoint (only a low-quality model, watermarked; its better models need an account), paid APIs (not used), local generation (no GPU on the build machine).

All generated images used one locked description of the garment, the model and the set
(`scripts/prompts/shot_list.py`) so the bomber reads as the same piece throughout.

## Files

### Generated (Z-Image-Turbo, Hugging Face Space) — campaign visualisations

| File (`public/assets/img/…`) | Shot | Status |
| --- | --- | --- |
| `hero_stare-*` | Black leopard facing camera, crimson studio (hero) | ✅ in place |
| `roar-*` | Leopard roaring at camera (scene 01) | ✅ in place |
| `roar_close-*` | Extreme close-up snarl (scene 01) | ✅ in place |
| `hero_stare_m-*` | Portrait crop of the hero for phones | ✅ in place |
| `walk-*` | Low-angle walk across the studio (scene 02) | ⏳ pending (falls back to `story_shadow`) |
| `model_walk-*` | Model in the bomber walking beside the leopard | ✅ in place |
| `jacket_chest-*` | Embossed rosettes under raking light (scene 03) | ✅ in place |
| `rosette_macro-*` | Leather macro | ✅ in place |
| `stare_sit-*` | Leopard sitting beside the model, staring (scene 04) | ⏳ pending (falls back to `hero_stare`) |
| `eyes-*` | Amber eyes macro | ✅ in place |
| `final-*` | Final reveal frame | ⏳ pending (falls back to `model_walk`) |
| `product_front-*`, `product_back-*`, `product_lining-*`, `product_cuff-*` | Product photography | ✅ in place |
| `portrait-*`, `full_length-*`, `look_back-*` | Editorial / Look 01 | ✅ in place |
| `story_shadow-*`, `rosettes_fur-*`, `drop02_coat-*` | Story, details, Drop 02 teaser | ✅ in place |

Licence: Z-Image-Turbo is released under Apache-2.0; the outputs are generated for
MELANIST and no third-party rights are claimed. They are **visualisations of a concept
garment**, labelled as digitally created on the site (footer, terms, credits). They are
not presented as photographs of a real product or a real animal.

Missing files never break the page: the film substitutes the nearest available frame
(`FILM_FALLBACKS` in `src/data/film.ts`) and every other image shows an on-brand panel.

### Photographs (Wikimedia Commons, CC BY-SA 4.0)

| File | Photographer | Source |
| --- | --- | --- |
| `doc_stare-*` | Darshan Ganapathy | https://commons.wikimedia.org/wiki/File:Tryst_with_Black_Panther.jpg |
| `doc_rosettes-*` | Atul.rewild | https://commons.wikimedia.org/wiki/File:Melanistic_leopard_at_Tadoba.jpg |

Used only in the factual **1 IN 10** section, captioned and credited as real photographs.

### Sound

| File | Source | Licence | Processing |
| --- | --- | --- | --- |
| `audio/roar.mp3` | "angry-tiger" by schots, Freesound #439280 ([Commons mirror](https://commons.wikimedia.org/wiki/File:439280_schots_angry-tiger.wav)) | CC0 1.0 | 3.6 s peak segment, slowed ~14 %, high-passed, faded, 128 kbps mono |
| `audio/growl.mp3` | same recording | CC0 1.0 | 3.4 s low segment, slowed ~22 %, faded |

Honest note: this is a **tiger** recording. No free, clearly licensed leopard roar was
found; big-cat snarls are acoustically close and it was pitched down to read larger.
Replace with a licensed leopard "sawing" call when one is sourced.

### Other

- `og.jpg` — 1200×630 crop of `hero_stare` for link previews.
- Fonts: Anton, Familjen Grotesk, Azeret Mono — Google Fonts, SIL Open Font License 1.1.

## Replace before selling

1. **All product, editorial and model imagery** with a real shoot of the production sample.
2. The roar/growl with a licensed leopard recording (optional but better).
3. Optionally, real footage per film shot (`video` field in `src/data/film.ts`).

## Rebuilding

```bash
pip install gradio_client pillow
python -I scripts/generate_images.py            # candidates → _staging/candidates/
# copy the chosen take to _staging/raw/<shot>.png, then:
npm run assets                                   # AVIF + WebP at 640/1080/1600/2048 + manifest
```
