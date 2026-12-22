#!/usr/bin/env python3
"""Turn extracted catalog pages into clean product photos, following clean.json.

Run after extract.py:  python scripts/extract-catalog-images/clean.py

Drops spec-sheet pages, joins double-page photos and crops away frames, spec panels and
captions. Results get a "-clean" slug (gallery files are cached as immutable, so a changed
image needs a new name) and replace the originals in public/gallery and data/gallery.json.
Images that were already cleaned are skipped, so the script is safe to run twice.
"""
import json
from pathlib import Path

from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "data" / "gallery.json"
MAX_EDGE = 1600


def trim_seam(img: Image.Image, side: str) -> Image.Image:
    """Cut the 1-4 px light/blended page edge that would show as a line where two halves meet."""
    w, h = img.size
    col = lambda i: i if side == "left" else w - 1 - i
    mean = lambda i: ImageStat.Stat(img.crop((col(i), 0, col(i) + 1, h)).convert("L")).mean[0]
    ref = mean(7)
    cut = next((i + 1 for i in range(5, -1, -1) if abs(mean(i) - ref) > 6), 0)
    return img.crop((cut, 0, w, h) if side == "left" else (0, 0, w - cut, h))


def main() -> None:
    recipe = json.loads(Path(__file__).with_name("clean.json").read_text(encoding="utf-8"))
    entries = json.loads(DATA.read_text(encoding="utf-8"))
    by_slug = {e["slug"]: e for e in entries}
    used, result = set(), {}

    for col, rules in recipe.items():
        if col.startswith("_"):
            continue
        used.update(f"{col}-{k}" for k in rules["drop"])
        for key, (x0, y0, x1, y1) in rules["crop"].items():
            slugs = [f"{col}-{k}" for k in key.split("+")]
            if not all(s in by_slug for s in slugs):
                continue
            pages = [Image.open(ROOT / "public" / by_slug[s]["src"].lstrip("/")).convert("RGB") for s in slugs]
            if len(pages) == 2:
                pages = [trim_seam(pages[0], "right"), trim_seam(pages[1], "left")]
            w, h = pages[0].size
            sheet = Image.new("RGB", (w * len(pages), h))
            for i, p in enumerate(pages):
                sheet.paste(p.resize((w, h), Image.LANCZOS) if p.size != (w, h) else p, (i * w, 0))
            img = sheet.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))
            img.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
            base = by_slug[slugs[0]]
            slug = f"{slugs[0]}-clean"
            src = f"/gallery/{col}/{slug}.webp"
            img.save(ROOT / "public" / src.lstrip("/"), "WEBP", quality=86, method=6)
            # Prefer the half of a spread whose alt text names the product
            alt = next((by_slug[s]["alt"] for s in slugs if ", page " not in by_slug[s]["alt"]), base["alt"])
            result[slugs[0]] = {**base, "slug": slug, "src": src, "width": img.width, "height": img.height, "alt": alt}
            used.update(slugs)

    out = []
    for e in entries:
        if e["slug"] in result:
            out.append(result[e["slug"]])
        elif e["slug"] not in used:
            out.append(e)
        if e["slug"] in used:
            (ROOT / "public" / e["src"].lstrip("/")).unlink(missing_ok=True)
    DATA.write_text(json.dumps(out, indent=2), encoding="utf-8")
    print(f"{len(entries)} images -> {len(out)} ({len(result)} cleaned)")


if __name__ == "__main__":
    main()
