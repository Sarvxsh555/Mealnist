"""
Generate MELANIST campaign stills with Z-Image-Turbo on the free Hugging Face Space.

  python -I scripts/generate_images.py              # every shot, seeds 11 and 29
  python -I scripts/generate_images.py roar final   # only these shots

Candidates land in _staging/candidates/<shot>_<n>.png. Pick the best take, copy it
to _staging/raw/<shot>.png, then run `npm run assets`.

Needs: pip install gradio_client. A free Hugging Face read token in HF_TOKEN (env or
.env.local) raises the daily ZeroGPU quota; anonymous use only allows a few images.
No paid API is used.
"""
import os
import shutil
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts", "prompts"))

from gradio_client import Client  # noqa: E402

import shot_list  # noqa: E402  (builds the locked prompt list)

OUT = os.path.join(ROOT, "_staging", "candidates")


def token():
    if os.environ.get("HF_TOKEN"):
        return os.environ["HF_TOKEN"]
    try:
        with open(os.path.join(ROOT, ".env.local"), encoding="utf-8") as f:
            for line in f:
                if line.strip().startswith("HF_TOKEN="):
                    return line.split("=", 1)[1].strip().strip('"') or None
    except OSError:
        pass
    return None


def main():
    os.makedirs(OUT, exist_ok=True)
    wanted = set(sys.argv[1:])
    jobs = [j for j in shot_list.out if not wanted or j["name"].rsplit("_", 1)[0] in wanted]
    tok = token()
    client = Client("Tongyi-MAI/Z-Image-Turbo", verbose=False, **({"token": tok} if tok else {}))
    print("auth:", "token" if tok else "anonymous", "| jobs:", len(jobs))
    for j in jobs:
        dst = os.path.join(OUT, j["name"] + ".png")
        if os.path.exists(dst):
            continue
        for attempt in range(3):
            try:
                r = client.predict(
                    prompt=j["prompt"], resolution=j["res"], seed=j["seed"], steps=9, shift=3.0,
                    random_seed=False, gallery_images=[], api_name="/generate",
                )
                src = r[0][0]["image"]
                shutil.copy(src["path"] if isinstance(src, dict) else src, dst)
                print("ok", j["name"])
                break
            except Exception as e:  # quota or queue errors
                msg = str(e)
                print("retry", j["name"], msg[:120])
                if "quota" in msg.lower():
                    print("ZeroGPU quota exhausted — try again later or add a free HF_TOKEN.")
                    return
                time.sleep(10)


if __name__ == "__main__":
    main()
