#!/usr/bin/env python3
"""Generate correctly-sized placeholder art for gourish-site.
Run once; replace outputs in assets/img/ with real Nano Banana renders (same filenames)."""
import os, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

random.seed(7); np.random.seed(7)
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'assets', 'img')
os.makedirs(OUT, exist_ok=True)

PINK = (255, 45, 155)
BONE = (237, 232, 220)
INK = (14, 15, 12)

def vgrad(w, h, top, bottom):
    t = np.array(top, float); b = np.array(bottom, float)
    ramp = np.linspace(0, 1, h)[:, None]
    row = t[None, :] * (1 - ramp) + b[None, :] * ramp          # (h, 3)
    arr = np.broadcast_to(row[:, None, :], (h, w, 3)).copy()   # (h, w, 3)
    return arr

def add_noise(arr, amt=6):
    return np.clip(arr + np.random.normal(0, amt, arr.shape), 0, 255)

def vignette(img, strength=0.55):
    w, h = img.size
    y, x = np.ogrid[:h, :w]
    cx, cy = w / 2, h / 2
    d = np.sqrt(((x - cx) / (w / 2)) ** 2 + ((y - cy) / (h / 2)) ** 2)
    mask = np.clip(1 - strength * np.clip(d - 0.45, 0, None), 0, 1)
    arr = np.asarray(img, float) * mask[:, :, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

def blobs(img, colors, n=14, rmin=0.08, rmax=0.3, alpha=60):
    w, h = img.size
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for _ in range(n):
        c = random.choice(colors)
        r = int(random.uniform(rmin, rmax) * w)
        x, y = random.randint(-r, w), random.randint(-r, h)
        d.ellipse([x, y, x + r * 2, y + int(r * 1.4)], fill=c + (alpha,))
    layer = layer.filter(ImageFilter.GaussianBlur(w // 30))
    img.paste(layer, (0, 0), layer)
    return img

def label(img, text):
    d = ImageDraw.Draw(img)
    w, h = img.size
    try:
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', max(18, w // 60))
    except Exception:
        f = ImageFont.load_default()
    msg = f'PLACEHOLDER — {text}'
    bbox = d.textbbox((0, 0), msg, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((w - tw) / 2, h - th - w // 40), msg, font=f, fill=(255, 255, 255, 140))
    return img

def bg(name, top, bottom, colors, w=2560, h=1440, stars=False):
    arr = add_noise(vgrad(w, h, top, bottom))
    img = Image.fromarray(arr.astype(np.uint8), 'RGB')
    img = blobs(img, colors)
    if stars:
        d = ImageDraw.Draw(img)
        for _ in range(700):
            x, y = random.randint(0, w), random.randint(0, h)
            r = random.choice([1, 1, 1, 2, 2, 3])
            c = random.choice([(255, 240, 200), (230, 220, 255), BONE])
            d.ellipse([x, y, x + r, y + r], fill=c)
    img = vignette(img)
    img = label(img, name.replace('.jpg', '').upper())
    img.save(os.path.join(OUT, name), quality=82)
    print('made', name)

def soft_silhouette(name, w, h, flip=False, portrait=False):
    """Painterly figure silhouette on transparency (stand-in for cutout PNGs)."""
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    body = (52, 48, 42, 255)
    robe = (96, 62, 50, 255)
    cx = w * (0.42 if not flip else 0.58)
    if portrait:
        d.ellipse([cx - w*0.13, h*0.10, cx + w*0.13, h*0.28], fill=body)             # head
        d.polygon([(cx - w*0.34, h*0.98), (cx - w*0.22, h*0.26), (cx + w*0.22, h*0.26), (cx + w*0.34, h*0.98)], fill=robe)
    else:
        d.ellipse([cx - w*0.09, h*0.16, cx + w*0.09, h*0.30], fill=body)             # head
        d.polygon([(cx - w*0.26, h*0.95), (cx - w*0.16, h*0.30), (cx + w*0.16, h*0.30), (cx + w*0.26, h*0.95)], fill=robe)
        # reaching arm toward inner edge
        ax_end = w * (0.98 if not flip else 0.02)
        pts = [(cx, h*0.38), (ax_end, h*0.40), (ax_end, h*0.445), (cx, h*0.46)]
        d.polygon(pts, fill=body)
    img = img.filter(ImageFilter.GaussianBlur(3))
    # slight texture
    a = np.asarray(img).astype(float)
    mask = a[:, :, 3] > 0
    noise = np.random.normal(0, 9, a[:, :, :3].shape)
    a[:, :, :3] = np.clip(a[:, :, :3] + noise * mask[:, :, None], 0, 255)
    Image.fromarray(a.astype(np.uint8), 'RGBA').save(os.path.join(OUT, name))
    print('made', name)

def foliage(name, w=2560, h=900):
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    dark = (18, 26, 18, 255)
    d.rectangle([0, int(h*0.55), w, h], fill=dark)
    x = 0
    while x < w:
        r = random.randint(60, 220)
        y = int(h * 0.55) + random.randint(-140, 30)
        d.ellipse([x - r, y - r, x + r, y + r], fill=dark)
        x += random.randint(40, 160)
    img = img.filter(ImageFilter.GaussianBlur(6))
    img.save(os.path.join(OUT, name))
    print('made', name)

def tear(name, w=2560, h=300):
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pts = [(0, h)]
    y = h * 0.45
    for x in range(0, w + 40, 40):
        y = min(max(y + random.randint(-26, 26), h*0.15), h*0.8)
        pts.append((x, y))
    pts.append((w, h))
    d.polygon(pts, fill=BONE + (255,))
    # shadow lip under the tear
    shadow = img.filter(ImageFilter.GaussianBlur(8))
    base = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    base.alpha_composite(shadow, (0, 6))
    base.alpha_composite(img)
    base.save(os.path.join(OUT, name))
    print('made', name)

def card(name, top, bottom, colors):
    w, h = 1200, 1500
    arr = add_noise(vgrad(w, h, top, bottom))
    img = Image.fromarray(arr.astype(np.uint8), 'RGB')
    img = blobs(img, colors, n=10)
    img = vignette(img, 0.7)
    img = label(img, name.replace('.jpg', '').upper())
    img.save(os.path.join(OUT, name), quality=85)
    print('made', name)

# ---- backgrounds ----
bg('hero-bg.jpg', (96, 108, 122), (34, 44, 34), [(140, 120, 90), (60, 80, 60), (120, 100, 130)])
bg('about-bg.jpg', (10, 14, 26), (24, 20, 34), [(30, 30, 60), (50, 30, 60)], stars=True)
bg('now-bg.jpg', (54, 40, 30), (20, 16, 14), [(120, 80, 40), (80, 50, 60), (255, 45, 155)])
bg('writing-bg.jpg', (38, 30, 24), (14, 12, 10), [(150, 100, 40), (90, 60, 30)])
bg('contact-bg.jpg', (16, 22, 20), (8, 10, 10), [(30, 50, 40), (255, 45, 155), (40, 40, 70)])

# ---- cutouts ----
soft_silhouette('hero-figure-left.png', 1400, 1800, flip=False)
soft_silhouette('hero-figure-right.png', 1400, 1800, flip=True)
soft_silhouette('about-figure.png', 1200, 1600, portrait=True)
foliage('hero-foliage.png')
tear('tear-edge.png')

# ---- project cards ----
card('card-prism.jpg', (30, 26, 40), (12, 10, 16), [(255, 45, 155), (80, 60, 120)])
card('card-lab-01.jpg', (40, 34, 24), (14, 12, 10), [(160, 120, 60), (60, 80, 60)])
card('card-lab-02.jpg', (24, 34, 36), (10, 12, 14), [(60, 110, 110), (255, 45, 155)])

print('ALL DONE ->', os.path.abspath(OUT))
