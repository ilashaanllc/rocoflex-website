#!/usr/bin/env python3
"""Trace the header wordmark (emblem + "Rocoflex" + "DESIGN STUDIO") to public/brand/logo-wordmark.svg.

Usage: pip install pillow numpy opencv-python-headless potracer "vtracer>=1"
       python scripts/brand/make-wordmark-svg.py

Lettering and the sketched ring are traced as single-colour outlines; the emblem disc
is traced as flat colour layers. The background is transparent.
"""
import re
from pathlib import Path

import cv2
import numpy as np
import potrace
import vtracer

ROOT = Path(__file__).resolve().parents[2]
UP = 4
BOX = (75, 257, 934, 627)  # x0, y0, x1, y1 in Logo Final.jpg: everything above the tagline
INK, GREY = "#262221", "#6d6863"

src = cv2.imread(str(ROOT / "Logo Final.jpg"))
x0, y0, x1, y1 = BOX
crop = cv2.resize(src[y0:y1, x0:x1], None, fx=UP, fy=UP, interpolation=cv2.INTER_CUBIC)
H, W = crop.shape[:2]

# Emblem disc: warm, light pixels, fitted with an ellipse
b, g, r = [c.astype(int) for c in cv2.split(crop)]
warm = ((r > 215) & (g > 210) & (r - b > 18) & (abs(r - g) < 14)).astype(np.uint8)
ys, xs = np.nonzero(warm)
cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
rx, ry = (xs.max() - xs.min()) / 2, (ys.max() - ys.min()) / 2
yy, xx = np.mgrid[0:H, 0:W]
disc = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2


def path(mask):  # potracer traces False pixels
    d = []
    pt = lambda p: f"{p.x / UP:.2f} {p.y / UP:.2f}"
    for c in potrace.Bitmap(mask == 0).trace(turdsize=20, alphamax=1.0, opttolerance=0.3):
        d.append(f"M{pt(c.start_point)}")
        for s in c.segments:
            d.append(f"L{pt(s.c)}L{pt(s.end_point)}" if s.is_corner
                     else f"C{pt(s.c1)} {pt(s.c2)} {pt(s.end_point)}")
        d.append("Z")
    return "".join(d)


grey = cv2.GaussianBlur(cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY), (0, 0), 1.2)
# The small "DESIGN STUDIO" letters are lighter than the wordmark, so they get their own threshold.
dark = ((grey < 150) & (disc > 0.90)).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(((grey < 180) & (disc > 1.2)).astype(np.uint8), connectivity=8)
small = np.zeros_like(dark)
for i in range(1, n):
    top, h = st[i, 1] / UP + y0, st[i, 3] / UP
    if top > 565 and top + h < 605 and st[i, 4] > 60:
        small[lab == i] = 1
dark[cv2.dilate(small, np.ones((5, 5), np.uint8)) == 1] = 0

# Emblem colour layers
ex0, ey0, ex1, ey1 = int(cx - rx), int(cy - ry), int(cx + rx) + 1, int(cy + ry) + 1
emb = cv2.medianBlur(cv2.bilateralFilter(crop[ey0:ey1, ex0:ex1], 11, 40, 9), 7)
# Reduce to a small palette in Lab, so the green bead keeps its own colours
lab_px = cv2.cvtColor(emb, cv2.COLOR_BGR2LAB).reshape(-1, 3).astype(np.float32)
cv2.setRNGSeed(1)
_, idx, pal = cv2.kmeans(lab_px, 14, None, (3, 40, 0.5), 3, cv2.KMEANS_PP_CENTERS)
emb = cv2.cvtColor(pal[idx.ravel()].reshape(emb.shape).astype(np.uint8), cv2.COLOR_LAB2BGR)
emb = cv2.medianBlur(emb, 9)
cfg = vtracer.Config(mode="spline", hierarchical="stacked", filter_speckle=11, simplify=1.2, color_precision=8,
                     layer_difference=0, corner_threshold=80, length_threshold=8, path_precision=0, optimize=0)
svg = vtracer.convert_bytes(cv2.imencode(".png", emb)[1].tobytes(), cfg)
layers = "".join(re.findall(r"<path[^>]*/>", svg))

out = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W // UP} {H // UP}" width="{W // UP}" height="{H // UP}">'
    f'<clipPath id="d"><ellipse cx="{cx / UP:.2f}" cy="{cy / UP:.2f}" rx="{rx / UP:.2f}" ry="{ry / UP:.2f}"/></clipPath>'
    f'<g clip-path="url(#d)"><g transform="translate({ex0 / UP} {ey0 / UP}) scale({1 / UP})">{layers}</g></g>'
    f'<path fill="{INK}" fill-rule="evenodd" d="{path(dark)}"/>'
    f'<path fill="{GREY}" fill-rule="evenodd" d="{path(small)}"/></svg>'
)
(ROOT / "public/brand/logo-wordmark.svg").write_text(out)
print("wordmark", (W // UP, H // UP), len(out), "bytes")
