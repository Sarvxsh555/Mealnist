"""
MELANIST asset pipeline.

Reads master images from  _staging/raw/<name>.(png|jpg)
Writes responsive AVIF + WebP renditions to public/assets/img/<name>-<w>.<ext>
Writes a manifest (dimensions, widths, blur placeholder) to src/data/images.generated.json

Run:  npm run assets      (requires Python 3 + Pillow >= 11.3 with AVIF support)
"""
import base64
import io
import json
import os
import sys

from PIL import Image, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "_staging", "raw")
OUT = os.path.join(ROOT, "public", "assets", "img")
MANIFEST = os.path.join(ROOT, "src", "data", "images.generated.json")

WIDTHS = [640, 1080, 1600, 2048]


def grade(im: Image.Image) -> Image.Image:
    """A light, consistent house grade: a touch more contrast, slightly richer reds."""
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageEnhance.Color(im).enhance(1.04)
    return im


def lqip(im: Image.Image) -> str:
    t = im.copy()
    t.thumbnail((28, 28))
    buf = io.BytesIO()
    t.save(buf, "WEBP", quality=40)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    manifest = {}
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf-8") as f:
            manifest = json.load(f)
    only = set(sys.argv[1:])
    for fn in sorted(os.listdir(RAW)):
        name, ext = os.path.splitext(fn)
        if ext.lower() not in (".png", ".jpg", ".jpeg", ".webp"):
            continue
        if only and name not in only:
            continue
        src = Image.open(os.path.join(RAW, fn)).convert("RGB")
        src = grade(src)
        w0, h0 = src.size
        widths = sorted({w for w in WIDTHS if w < w0} | {min(w0, WIDTHS[-1])})
        for w in widths:
            h = round(h0 * w / w0)
            im = src.resize((w, h), Image.LANCZOS) if w != w0 else src
            im.save(os.path.join(OUT, f"{name}-{w}.webp"), "WEBP", quality=80, method=6)
            im.save(os.path.join(OUT, f"{name}-{w}.avif"), "AVIF", quality=58, speed=6)
        manifest[name] = {"w": w0, "h": h0, "widths": widths, "lqip": lqip(src)}
        print("built", name, widths)
    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=1, sort_keys=True)
    print("manifest:", len(manifest), "images")


if __name__ == "__main__":
    main()
