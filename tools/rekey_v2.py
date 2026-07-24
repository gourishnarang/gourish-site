import numpy as np
from PIL import Image, ImageFilter
import os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

def key(src, dst, preview, erode=1.32, bias=0.20):
    img = Image.open(src).convert('RGB')
    a = np.asarray(img).astype(float)
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    d = g - np.maximum(r, b)
    alpha = np.clip(1.0 - (d - 6.0) / 46.0, 0.0, 1.0)
    alpha = np.clip(alpha * erode - bias, 0.0, 1.0)
    am = Image.fromarray((alpha * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(1.0))
    alpha = np.asarray(am).astype(float) / 255.0
    g2 = np.where(d > 0, np.maximum(r, b), g)
    edge = alpha < 0.9
    g2 = np.where(edge & (g2 > (r + b) / 2), (r + b) / 2, g2)
    out = np.dstack([r, g2, b, alpha * 255]).astype(np.uint8)
    res = Image.fromarray(out, 'RGBA')
    res.save(dst, 'WEBP', quality=90, method=6)
    # preview over dark
    bg = Image.new('RGBA', img.size, (14, 15, 12, 255))
    bg.alpha_composite(res)
    scale = 900 / img.size[0]
    bg.convert('RGB').resize((900, int(img.size[1] * scale))).save(preview, quality=86)
    # report how much survived
    kept = (alpha > 0.5).mean() * 100
    print(f'{os.path.basename(dst)}: {kept:.0f}% opaque')

key('assets/img/hero-figure-left.png',  'assets/img/hero-figure-left.webp',  'assets/previews/rk-left.jpg')
key('assets/img/hero-figure-right.png', 'assets/img/hero-figure-right.webp', 'assets/previews/rk-right.jpg')
key('assets/img/about-figure.png',      'assets/img/about-figure.webp',      'assets/previews/rk-about.jpg')
key('assets/img/hero-foliage.png',      'assets/img/hero-foliage.webp',      'assets/previews/rk-foliage.jpg')
print('done')
