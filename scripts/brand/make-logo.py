#!/usr/bin/env python3
"""Make transparent logo variants from 'Logo Final.jpg'.

Outputs (public/brand/): logo.png (full, transparent, cropped), emblem.png (emblem only),
plus app/icon.png, app/apple-icon.png and public/og-image.png.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
src = Image.open(ROOT / "Logo Final.jpg").convert("RGB")
W, H = src.size
px = src.load()
INK = (38, 34, 33)  # #262221

# 1) find the cream emblem disc (warm, light, saturated-ish pixels)
xs, ys = [], []
for y in range(H):
    for x in range(W):
        r, g, b = px[x, y]
        if r > 215 and g > 210 and r - b > 18 and abs(r - g) < 14:
            xs.append(x); ys.append(y)
ex0, ex1, ey0, ey1 = min(xs), max(xs), min(ys), max(ys)
disc = Image.new("L", (W, H), 0)
ImageDraw.Draw(disc).ellipse((ex0 - 1, ey0 - 1, ex1 + 1, ey1 + 1), fill=255)
disc = disc.filter(ImageFilter.GaussianBlur(1.2))
dpx = disc.load()

# 2) build RGBA: inside the disc keep original colour, elsewhere ink + luminance alpha
out = Image.new("RGBA", (W, H))
opx = out.load()
BG_CUT, INK_L = 222.0, 45.0
for y in range(H):
    for x in range(W):
        r, g, b = px[x, y]
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        a_ink = max(0.0, min(1.0, (BG_CUT - lum) / (BG_CUT - INK_L)))
        d = dpx[x, y] / 255.0
        if d > 0:
            a = d + (1 - d) * a_ink
            col = tuple(int(c * d + i * (1 - d)) for c, i in zip((r, g, b), INK))
            opx[x, y] = (*col, int(a * 255))
        else:
            opx[x, y] = (*INK, int(a_ink * 255))

bbox = out.getchannel("A").point(lambda v: 255 if v > 12 else 0).getbbox()
logo = out.crop((bbox[0] - 8, bbox[1] - 8, bbox[2] + 8, bbox[3] + 8))
brand = ROOT / "public" / "brand"
brand.mkdir(parents=True, exist_ok=True)
logo.save(brand / "logo.png", optimize=True)
print("logo", logo.size, "disc", (ex0, ey0, ex1, ey1))

# 3) emblem only (disc + sketchy ring), square
pad = 10
emb = out.crop((ex0 - pad, ey0 - pad, ex1 + pad, ey1 + pad))
s = max(emb.size)
sq = Image.new("RGBA", (s, s), (0, 0, 0, 0))
sq.paste(emb, ((s - emb.width) // 2, (s - emb.height) // 2))
# keep only the round emblem (drops the tip of the wordmark's "f" in the corner)
ring = Image.new("L", (s * 4, s * 4), 0)
ImageDraw.Draw(ring).ellipse((0, 0, s * 4 - 1, s * 4 - 1), fill=255)
ring = ring.resize((s, s), Image.LANCZOS)
sq.putalpha(Image.composite(sq.getchannel("A"), Image.new("L", (s, s), 0), ring))
sq.save(brand / "emblem.png", optimize=True)
icon = sq.resize((256, 256), Image.LANCZOS).quantize(colors=128, method=Image.Quantize.FASTOCTREE)
icon.convert("RGBA").save(ROOT / "app" / "icon.png", optimize=True)
sq.resize((64, 64), Image.LANCZOS).save(ROOT / "app" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
apple = Image.new("RGBA", (180, 180), (255, 255, 255, 255))
e = sq.resize((160, 160), Image.LANCZOS)
apple.alpha_composite(e, (10, 10))
apple.convert("RGB").save(ROOT / "app" / "apple-icon.png", optimize=True)
print("emblem", sq.size)

# 4) Open Graph image 1200x630 on white
og = Image.new("RGBA", (1200, 630), (255, 255, 255, 255))
l = logo.copy(); l.thumbnail((980, 520), Image.LANCZOS)
og.alpha_composite(l, ((1200 - l.width) // 2, (630 - l.height) // 2))
og.convert("RGB").save(ROOT / "public" / "og-image.png", optimize=True)
print("og ok")

# 5) Wordmark without the tagline line (for the compact header).
#    The tagline is the last block of rows, separated by a horizontal gap.
alpha = logo.getchannel("A")
rows = [max(alpha.crop((0, y, logo.width, y + 1)).tobytes()) > 40 for y in range(logo.height)]
y = logo.height - 1
while y > 0 and not rows[y]: y -= 1        # bottom of tagline
while y > 0 and rows[y]: y -= 1            # top of tagline
cut = y
wm = logo.crop((0, 0, logo.width, cut))
wm = wm.crop(wm.getchannel("A").point(lambda v: 255 if v > 12 else 0).getbbox())
wm.save(brand / "logo-wordmark.png", optimize=True)
print("wordmark", wm.size)
