#!/usr/bin/env python3
"""
Extract gallery images and cover thumbnails from the Rocoflex catalog PDFs.

Usage (from the project root):
    pip install -r scripts/extract-catalog-images/requirements.txt
    python scripts/extract-catalog-images/extract.py            # all catalogs
    python scripts/extract-catalog-images/extract.py milestone  # one collection

What it does, per catalog in Catalogs/:
  1. Maps the file to a collection slug (see COLLECTIONS below).
  2. For every page except the front/back covers:
       - Looks for large embedded photos (short side >= MIN_SHORT_SIDE px and
         covering a meaningful part of the page). These are exported on their own.
       - If the page is "flattened" (no usable embedded photo, or the page was
         printed into many small image tiles, as iOS "Print to PDF" does), the
         whole page is rendered at RENDER_DPI instead.
  3. Drops plain-colour / text-only results, exact duplicates (hash) and
     near-duplicates (perceptual hash).
  4. Applies the hand-made exclusion list in curation.json (the review step).
  5. Saves WebP files (max 1600 px long edge, q80) to public/gallery/<slug>/,
     page 1 as a cover to public/covers/<slug>.webp, and writes data/gallery.json.

The original PDFs are only read, never modified.
"""
from __future__ import annotations

import hashlib
import io
import json
import re
import shutil
import sys
from pathlib import Path

import pymupdf  # PyMuPDF
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[2]
CATALOG_DIR = ROOT / "Catalogs"
GALLERY_DIR = ROOT / "public" / "gallery"
COVER_DIR = ROOT / "public" / "covers"
DATA_FILE = ROOT / "data" / "gallery.json"
CURATION_FILE = Path(__file__).with_name("curation.json")

# filename keyword (lower-case) -> (slug, display name)
COLLECTIONS = [
    ("alex varga", "alex-varga", "Alex Varga"),
    ("andy cartwright", "andy-cartwright", "Andy Cartwright"),
    ("colour pop", "colour-pop", "Colour POP"),
    ("milestone", "milestone", "Milestone"),
]

MIN_SHORT_SIDE = 300        # px, native resolution of an embedded image
MIN_PAGE_COVERAGE = 0.12    # embedded image must cover >= 12% of the page
TILED_PAGE_IMAGE_COUNT = 25 # more images than this on a page => flattened/tiled
RENDER_DPI = 150
MAX_EDGE = 1600
WEBP_QUALITY = 80
COVER_MAX_EDGE = 900
PLAIN_STDDEV = 22           # below this the image is (almost) a flat colour
DOMINANT_RATIO = 0.80       # >80% pixels near one colour => background/text page
NEAR_DUP_BITS = 6           # dHash Hamming distance treated as a duplicate

CODE_RE = re.compile(r"\b([A-Z]{2,3}-[A-Z]{2}-\d{2,5}(?:-[A-Z])?)\b")


def collection_for(pdf: Path):
    name = pdf.name.lower()
    for key, slug, label in COLLECTIONS:
        if key in name:
            return slug, label
    return None


def load_curation() -> dict:
    if CURATION_FILE.exists():
        return json.loads(CURATION_FILE.read_text(encoding="utf-8"))
    return {}


def pixmap_to_pil(pix: pymupdf.Pixmap) -> Image.Image:
    if pix.alpha or pix.n not in (1, 3):
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    mode = "L" if pix.n == 1 else "RGB"
    return Image.frombytes(mode, (pix.width, pix.height), pix.samples).convert("RGB")


def fit(img: Image.Image, max_edge: int) -> Image.Image:
    if max(img.size) > max_edge:
        img = img.copy()
        img.thumbnail((max_edge, max_edge), Image.LANCZOS)
    return img


def trim_white(img: Image.Image, threshold: int = 245, pad: int = 0) -> Image.Image:
    """Crop away near-white page margins (common on pages printed via iOS)."""
    gray = img.convert("L").point(lambda v: 255 if v < threshold else 0)
    box = gray.getbbox()
    if not box:
        return img
    w, h = img.size
    box = (max(0, box[0] - pad), max(0, box[1] - pad), min(w, box[2] + pad), min(h, box[3] + pad))
    # Only trim if it removes a real margin and keeps most of the content.
    if (box[2] - box[0]) * (box[3] - box[1]) < 0.4 * w * h or box == (0, 0, w, h):
        return img
    return img.crop(box)


def is_plain(img: Image.Image) -> bool:
    """True for flat colour, or mostly one colour with a little text."""
    small = img.copy()
    small.thumbnail((160, 160))
    stat = ImageStat.Stat(small.convert("L"))
    if stat.stddev[0] < PLAIN_STDDEV:
        return True
    q = small.quantize(colors=8)
    counts = sorted((c for c, _ in q.getcolors()), reverse=True)
    return counts[0] / sum(counts) > DOMINANT_RATIO


def dhash(img: Image.Image) -> int:
    g = img.convert("L").resize((9, 8), Image.LANCZOS)
    px = g.tobytes()
    bits = 0
    for row in range(8):
        for col in range(8):
            bits = (bits << 1) | (px[row * 9 + col] > px[row * 9 + col + 1])
    return bits


def _name_after(lines: list[str], i: int, code: str) -> str:
    """Join the 1-3 short title lines that follow a product code."""
    parts = []
    rest = lines[i].replace(code, "").strip(" -|")
    if rest:
        parts.append(rest)
    for ln in lines[i + 1:i + 4]:
        if len(ln) <= 3 or ln.isdigit() or ln.endswith(".") or len(ln) > 45 or CODE_RE.search(ln):
            break
        parts.append(ln)
    name = re.sub(r"\s+", " ", " ".join(parts)).strip()
    if name.isupper():
        name = name.title().replace("Ml", "ml")
    return name[:90]


def alt_for(page: pymupdf.Page, rect: pymupdf.Rect | None, label: str, page_no: int) -> str:
    """Product name + code from text near the image (else anywhere on the page), else generic."""
    areas = [rect + (-60, -60, 60, 60)] if rect else []
    areas.append(page.rect)
    for area in areas:
        try:
            text = page.get_text("text", clip=area) or ""
        except Exception:
            text = ""
        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
        for i, ln in enumerate(lines):
            m = CODE_RE.search(ln)
            if m:
                name = _name_after(lines, i, m.group(1))
                return f"{label}: {name} ({m.group(1)})" if name else f"{label} product {m.group(1)}"
    return f"{label} product, page {page_no}"


def page_candidates(page: pymupdf.Page):
    """Large embedded photos on a page, or None if the page is flattened/tiled."""
    infos = page.get_image_info(xrefs=True)
    if len(infos) > TILED_PAGE_IMAGE_COUNT:
        return None
    page_area = page.rect.width * page.rect.height
    found = []
    seen_rects = []
    for info in infos:
        w, h = info.get("width", 0), info.get("height", 0)
        if min(w, h) < MIN_SHORT_SIDE:
            continue
        r = pymupdf.Rect(info["bbox"]) & page.rect
        if r.is_empty or (r.width * r.height) / page_area < MIN_PAGE_COVERAGE:
            continue
        if any(abs(r.x0 - s.x0) < 2 and abs(r.y0 - s.y0) < 2 for s in seen_rects):
            continue  # same placement drawn twice (image + soft mask)
        seen_rects.append(r)
        found.append((info, r))
    return found or None


def render_clip(page: pymupdf.Page, rect: pymupdf.Rect, native_px: int | None = None) -> Image.Image:
    """Render a page region. Uses enough resolution to keep native detail, capped by MAX_EDGE."""
    long_pt = max(rect.width, rect.height)
    target_px = min(MAX_EDGE, native_px or int(long_pt / 72 * RENDER_DPI))
    zoom = max(target_px / long_pt, RENDER_DPI / 72 if native_px is None else 0.5)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=rect, alpha=False)
    return pixmap_to_pil(pix)


def process(pdf: Path, slug: str, label: str, curation: dict, stats: dict) -> list[dict]:
    doc = pymupdf.open(pdf)
    out_dir = GALLERY_DIR / slug
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)

    # Cover thumbnail from page 1
    COVER_DIR.mkdir(parents=True, exist_ok=True)
    cover = fit(trim_white(render_clip(doc[0], doc[0].rect)), COVER_MAX_EDGE)
    cover.save(COVER_DIR / f"{slug}.webp", "WEBP", quality=WEBP_QUALITY, method=6)

    cur = curation.get(slug, {})
    excluded = set(cur.get("exclude", []))
    skip_pages = set(cur.get("skipPages", []))
    entries, hashes, dhashes = [], set(), []
    s = {"embedded": 0, "rendered": 0, "skipped_plain": 0, "skipped_dup": 0,
         "skipped_curation": 0, "skipped_small": 0}

    last = doc.page_count - 1
    for pno in range(doc.page_count):
        page_no = pno + 1
        if pno in (0, last) or page_no in skip_pages:
            continue  # covers / pages excluded by curation
        page = doc[pno]
        cands = page_candidates(page)
        items: list[tuple[Image.Image, pymupdf.Rect | None, str]] = []
        if cands:
            for info, rect in cands:
                img = render_clip(page, rect, native_px=max(info["width"], info["height"]))
                items.append((img, rect, "embedded"))
        else:
            items.append((trim_white(render_clip(page, page.rect)), None, "rendered"))

        for idx, (img, rect, kind) in enumerate(items, start=1):
            if min(img.size) < MIN_SHORT_SIDE:
                s["skipped_small"] += 1
                continue
            if is_plain(img):
                s["skipped_plain"] += 1
                continue
            img = fit(img, MAX_EDGE)
            h = hashlib.sha1(img.tobytes()).hexdigest()
            d = dhash(img)
            if h in hashes or any(bin(d ^ o).count("1") <= NEAR_DUP_BITS for o in dhashes):
                s["skipped_dup"] += 1
                continue
            name = f"{slug}-p{page_no:02d}-{idx}"
            if name in excluded:
                s["skipped_curation"] += 1
                continue
            hashes.add(h)
            dhashes.append(d)
            img.save(out_dir / f"{name}.webp", "WEBP", quality=WEBP_QUALITY, method=6)
            s[kind] += 1
            entries.append({
                "collection": slug,
                "slug": name,
                "src": f"/gallery/{slug}/{name}.webp",
                "width": img.width,
                "height": img.height,
                "alt": alt_for(page, rect, label, page_no),
                "page": page_no,
            })
    stats[slug] = {**s, "kept": len(entries), "pages": doc.page_count}
    return entries


def main(argv: list[str]) -> int:
    only = set(argv[1:])
    curation = load_curation()
    pdfs = sorted(CATALOG_DIR.glob("*.pdf"))
    if not pdfs:
        print(f"No PDFs found in {CATALOG_DIR}")
        return 1

    existing = []
    if only and DATA_FILE.exists():
        existing = [e for e in json.loads(DATA_FILE.read_text(encoding="utf-8"))
                    if e["collection"] not in only]

    stats: dict = {}
    all_entries = list(existing)
    for pdf in pdfs:
        match = collection_for(pdf)
        if not match:
            print(f"! Skipping {pdf.name}: no collection mapping (edit COLLECTIONS)")
            continue
        slug, label = match
        if only and slug not in only:
            continue
        print(f"> {pdf.name} -> {slug}", flush=True)
        all_entries += process(pdf, slug, label, curation, stats)

    order = [c[1] for c in COLLECTIONS]
    all_entries.sort(key=lambda e: (order.index(e["collection"]), e["page"], e["slug"]))
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps(all_entries, indent=2), encoding="utf-8")

    print("\nSummary")
    print(f"{'collection':<18}{'pages':>6}{'kept':>6}{'embed':>7}{'render':>8}"
          f"{'plain':>7}{'dup':>5}{'small':>7}{'curated':>9}")
    for slug, s in stats.items():
        print(f"{slug:<18}{s['pages']:>6}{s['kept']:>6}{s['embedded']:>7}{s['rendered']:>8}"
              f"{s['skipped_plain']:>7}{s['skipped_dup']:>5}{s['skipped_small']:>7}{s['skipped_curation']:>9}")
    skipped = sum(s["skipped_plain"] + s["skipped_dup"] + s["skipped_small"] + s["skipped_curation"]
                  for s in stats.values())
    print(f"\nTotal kept: {len(all_entries)}  |  skipped this run: {skipped}")
    print(f"Wrote {DATA_FILE.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
