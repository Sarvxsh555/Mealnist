# MELANIST — Drop 01: The Rosette Bomber

A cinematic fashion e-commerce site for a single garment: an oversized black lambskin
bomber, heat-embossed with tonal leopard rosettes that only show in hard light.

The visitor lands in a crimson studio facing a black leopard, presses **WAKE HIM**, and
watches a ~26-second film (roar → walk → the jacket → the stare → reveal) before
dropping into a working product page, editorial story, and a Drop 02 signup.

## Run it

```bash
npm install
npm run dev          # web on http://localhost:5173, API on :3001 (proxied at /api)
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite + the Express API with hot reload |
| `npm run build` | Typecheck, build the site to `dist/`, compile the server to `dist-server/` |
| `npm start` | Production server: serves `dist/` and `/api` on `$PORT` (default 3001) |
| `npm test` | Vitest: cart logic, content integrity, signup API |
| `npm run assets` | Rebuild responsive AVIF/WebP renditions from `_staging/raw/` |

QA helper: append `?reduced-motion=1` to any URL to preview the reduced-motion experience
without changing OS settings.

## Deploy

**Vercel (recommended one-click / GitHub deploy)** — configured via `vercel.json` and `api/`:

- Builds `dist/` via `npm run build:web` and serves SPA routes with an `/index.html` fallback.
- Exposes `/api/health` (`api/health.ts`) and `/api/subscribe` (`api/subscribe.ts`) as Node.js serverless functions.
- Set `NEWSLETTER_WEBHOOK_URL` (and optionally `NEWSLETTER_WEBHOOK_SECRET`) in Vercel Project Environment Variables so Drop 02 signups forward permanently to your ESP.

**Node host (Render, Railway, Fly.io, a VPS)** — runs the unified Express server:

```bash
npm ci && npm run build
npm start            # listens on $PORT
```

Set `NEWSLETTER_WEBHOOK_URL` to forward signups to your email provider. Without it,
signups are appended to `.data/subscribers.json` (set `DATA_DIR` to a persistent disk).

**Other static hosts (Netlify, Cloudflare Pages)** — deploy `dist/` with an SPA fallback
to `index.html`, and set `VITE_SUBSCRIBE_URL` at build time to a form endpoint
(a serverless function, Formspree, your ESP's signup URL). Everything else is static.

## Architecture

```
src/
  data/        product.ts, film.ts (the film as data), images.ts, assetManifest.ts
  lib/         audio.ts (Web Audio engine), cart.tsx (reducer + localStorage),
               scroll.ts (Lenis + GSAP ScrollTrigger), reveals.ts, particles.ts, preload.ts
  components/  film/ (hero + WAKE HIM film), shop/ (gallery, zoom, size guide, bag),
               sections/ (Story, 1 IN 10, Look 01, Details, Drop 02), Nav, Loader, Cursor
  pages/       HomePage, InfoPage (shipping/care/privacy/terms), CreditsPage, 404
server/        Express: /api/subscribe (validation, honeypot, rate limit, webhook), static serving
scripts/       build_assets.py, generate_images.py, cut_audio.py, prompts/shot_list.py
_staging/      raw masters (raw/), audio masters, generation candidates (gitignored)
_archive/      the previous OneSash site this folder contained, kept intact for reference
```

### The film

`src/data/film.ts` defines scenes → shots. Each shot has a still, a duration, a camera
move (`slam`, `push`, `track-right`, `tilt-down`, `rise`, `drift`), a transition (`flash`,
`cut`, `fade`, `wipe`, `iris`) and optional shake, particles, light sweep and sound cue.
`Film.tsx` compiles this into one GSAP timeline.

**Adding real footage later:** give a shot `video: { mp4: "/assets/video/roar.mp4", webm?: … }`.
The player plays the clip for that shot and silently falls back to the still + camera
move if the clip can't load. Nothing else changes.

### Sound

No sound plays until WAKE HIM is pressed. The roar and growl are files; studio room tone,
whooshes and the sub-bass impact are synthesised with the Web Audio API. Mute persists.
Missing or undecodable audio is skipped — the film keeps its visual timing.

## What is real, what needs a backend

Works now:
- Loader with real progress (hero frames + fonts), hero, WAKE HIM film with sound, skip,
  replay, pause-when-scrolled-away, reduced-motion variant
- Gallery with thumbnails, swipe, keyboard, hover lens and full-screen zoom
- Size selector, size guide, quantity, add to bag, bag drawer, quantity edits, remove,
  subtotal, persistence across reloads and tabs
- Drop 02 signup: client + server validation, loading/success/error/duplicate states,
  stored server-side, optional webhook forwarding

Needs integration before selling:
- **Checkout/payments.** No payment provider is connected and none is faked; the
  Checkout button explains that ordering opens at release. To go live, create a Stripe
  Checkout Session (or Shopify Storefront cart) from the bag lines in a server route
  (`POST /api/checkout`) and redirect to its URL; handle fulfilment via webhooks.
- **Email delivery.** Connect `NEWSLETTER_WEBHOOK_URL` to your ESP.
- **Product photography.** See ASSETS.md — campaign and product images are generated
  visualisations of a concept garment and must be replaced by a real shoot before sale.
