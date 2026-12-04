import { imageInfo, srcSet, type ImageKey } from "../data/images";

const cache = new Map<ImageKey, Promise<boolean>>();
let host: HTMLDivElement | null = null;

function getHost() {
  if (!host) {
    host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;left:-9999px;top:0";
    document.body.appendChild(host);
  }
  return host;
}

/**
 * Preloads an image through a real <picture> with the same sources and sizes
 * the page uses, so the browser picks (and caches) the identical candidate.
 * Resolves true when decoded, false on failure — never rejects.
 */
export function preloadImage(key: ImageKey, sizes = "100vw"): Promise<boolean> {
  const hit = cache.get(key);
  if (hit) return hit;
  const info = imageInfo(key);
  if (!info) {
    const p = Promise.resolve(false);
    cache.set(key, p);
    return p;
  }
  const p = new Promise<boolean>((resolve) => {
    const pic = document.createElement("picture");
    for (const ext of ["avif", "webp"] as const) {
      const s = document.createElement("source");
      s.type = `image/${ext}`;
      s.srcset = srcSet(key, ext) ?? "";
      s.sizes = sizes;
      pic.appendChild(s);
    }
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.src = `/assets/img/${key}-${info.widths[0]}.webp`;
    pic.appendChild(img);
    getHost().appendChild(pic);
    const done = (ok: boolean) => {
      resolve(ok);
      window.setTimeout(() => pic.remove(), 0);
    };
    img.onload = () => {
      if (img.decode) img.decode().then(() => done(true), () => done(true));
      else done(true);
    };
    img.onerror = () => done(false);
  });
  cache.set(key, p);
  return p;
}

/** Preloads a list, reporting real progress (0–1) as each file settles. */
export function preloadAll(keys: ImageKey[], onProgress?: (p: number) => void, sizes?: string) {
  let settled = 0;
  const unique = [...new Set(keys)];
  onProgress?.(unique.length ? 0 : 1);
  return Promise.all(
    unique.map((k) =>
      preloadImage(k, sizes).then((ok) => {
        settled++;
        onProgress?.(settled / unique.length);
        return ok;
      })
    )
  );
}
