#!/usr/bin/env python3
"""Chroma-key green-bg cutouts + convert backgrounds. Idempotent."""
import os
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'assets', 'generated images')
OUT = os.path.join(HERE, '..', 'assets', 'img')
PREV = os.path.join(HERE, '..', 'assets', 'previews')
os.makedirs(PREV, exist_ok=True)

def chroma_key(src, dst, preview):
    img = Image.open(src).convert('RGB')
    a = np.asarray(img).astype(float)
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]

    # green dominance
    d = g - np.maximum(r, b)

    # alpha: opaque where d<=8, transparent where d>=60
    alpha = np.clip(1.0 - (d - 8.0) / 52.0, 0.0, 1.0)

    # tighten: kill soft green halo
    alpha = np.clip(alpha * 1.18 - 0.09, 0.0, 1.0)

    # feather 1px
    am = Image.fromarray((alpha * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(0.8))
    alpha = np.asarray(am).astype(float) / 255.0

    # despill: wherever green dominates, clamp G to max(R,B)
    spill = d > 0
    g2 = np.where(spill, np.maximum(r, b), g)

    out = np.dstack([r, g2, b, alpha * 255]).astype(np.uint8)
    Image.fromarray(out, 'RGBA').save(dst)

    # preview over dark bg to inspect edges
    bg = Image.new('RGBA', img.size, (18, 20, 24, 255))
    bg.alpha_composite(Image.fromarray(out, 'RGBA'))
    bg.convert('RGB').resize((img.size[0] // 2, img.size[1] // 2)).save(preview, quality=88)
    print('cutout ->', os.path.basename(dst))

def to_jpg(src, dst, q=85):
    Image.open(src).convert('RGB').save(dst, quality=q)
    print('jpg    ->', os.path.basename(dst), f'{os.path.getsize(dst)//1024}KB')

# --- cutouts ---
chroma_key(os.path.join(SRC, 'hero-figure-left.png'),
           os.path.join(OUT, 'hero-figure-left.png'),
           os.path.join(PREV, 'prev-left.jpg'))
chroma_key(os.path.join(SRC, 'hero-figure-right.png.png'),
           os.path.join(OUT, 'hero-figure-right.png'),
           os.path.join(PREV, 'prev-right.jpg'))
chroma_key(os.path.join(SRC, 'about-figure.png'),
           os.path.join(OUT, 'about-figure.png'),
           os.path.join(PREV, 'prev-about.jpg'))

# --- flats ---
for name in ['hero-bg', 'about-bg', 'now-bg', 'writing-bg', 'contact-bg', 'card-prism']:
    to_jpg(os.path.join(SRC, name + '.png'), os.path.join(OUT, name + '.jpg'))

print('DONE')
