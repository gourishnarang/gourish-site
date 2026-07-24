import numpy as np
from PIL import Image, ImageDraw, ImageEnhance
import os

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(os.path.join(HERE, '..'))
W, H = 1600, 900

def load(p): return Image.open(p).convert('RGBA')
def loadrgb(p): return Image.open(p).convert('RGB')

def cover(img, w, h):
    s = max(w / img.width, h / img.height)
    return img.resize((int(img.width * s), int(img.height * s)))

def regrade_rgb(img):
    a = np.asarray(img).astype(np.float32) / 255.0
    lo = np.percentile(a, 1.5); hi = np.percentile(a, 99.0)
    a = np.clip((a - lo) / max(1e-4, (hi - lo)), 0, 1)
    a = a ** 0.92
    a = 0.5 + 1.18 * (a - 0.5)
    a = np.clip(a, 0, 1)
    o = Image.fromarray((a * 255).astype(np.uint8))
    o = ImageEnhance.Color(o).enhance(1.22)
    o = ImageEnhance.Brightness(o).enhance(1.06)
    return o

def build(graded, fill_frame, flare, fname):
    bg = loadrgb('assets/img/hero-bg.jpg')
    if graded: bg = regrade_rgb(bg)
    bg = cover(bg, W, H)
    canvas = Image.new('RGB', (W, H)); canvas.paste(bg, ((W - bg.width) // 2, (H - bg.height) // 2))
    canvas = canvas.convert('RGBA')

    figh_frac = 1.06 if fill_frame else 0.88
    top_frac = -0.03 if fill_frame else 0.06
    spread = 60.0 if fill_frame else 55.6
    figh = int(figh_frac * H); vh = H / 100

    def place(path, side):
        im = load(path)
        if graded:
            rgb = regrade_rgb(im.convert('RGB'))
            im = Image.merge('RGBA', (*rgb.split(), im.split()[3]))
        w = int(figh * im.width / im.height)
        im = im.resize((w, figh))
        x = int(W * 0.5 - spread * vh) if side == 'L' else int(W - (W * 0.5 - spread * vh) - w)
        canvas.alpha_composite(im, (x, int(top_frac * H)))

    place('assets/img/hero-figure-left.webp', 'L')
    place('assets/img/hero-figure-right.webp', 'R')

    fol = load('assets/img/hero-foliage.webp')
    cw = int(W * 1.08); s = cw / fol.width; fol = fol.resize((cw, int(fol.height * s)))
    canvas.alpha_composite(fol, (int(-W * 0.04), H - fol.height + int(H * 0.06)))
    canvas = canvas.convert('RGB')

    if flare:
        arr = np.asarray(canvas).astype(np.float32)
        sx, sy = W * 0.5, H * 0.165
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        d = np.hypot(xx - sx, yy - sy)
        bloom = np.exp(-(d ** 2) / (2 * 180 ** 2))
        for c in range(3):
            arr[..., c] = 255 - (255 - arr[..., c]) * (1 - 0.85 * bloom)
        core = np.exp(-(d ** 2) / (2 * 46 ** 2))
        for c in range(3):
            arr[..., c] = arr[..., c] * (1 - core) + 255 * core

        def streak(ang, length, thick, peak):
            ca, sa = np.cos(ang), np.sin(ang)
            u = (xx - sx) * ca + (yy - sy) * sa
            v = -(xx - sx) * sa + (yy - sy) * ca
            sfield = np.exp(-(u ** 2) / (2 * length ** 2)) * np.exp(-(v ** 2) / (2 * thick ** 2))
            for c, val in zip(range(3), (255, 240, 220)):
                arr[..., c] = arr[..., c] * (1 - peak * sfield) + val * peak * sfield

        streak(0, 260, 2.2, 0.9); streak(np.pi / 2, 150, 2.0, 0.7)
        streak(np.pi / 4, 120, 1.6, 0.5); streak(-np.pi / 4, 120, 1.6, 0.5)
        canvas = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
        d2 = ImageDraw.Draw(canvas); rng = np.random.default_rng(5)
        for _ in range(220):
            a = rng.uniform(0, 2 * np.pi); rr = abs(rng.normal(0, 70))
            x, y = sx + np.cos(a) * rr, sy + np.sin(a) * rr
            if not (0 < x < W and 0 < y < H): continue
            c = rng.random(); sz = rng.uniform(0.6, 2.6)
            col = (255, 250, 240) if c < 0.7 else (255, 120, 190)
            d2.ellipse([x - sz, y - sz, x + sz, y + sz], fill=col)

    canvas.save(fname, quality=90)
    print('saved', fname)

build(False, False, False, 'assets/previews/HERO-before.jpg')
build(True, True, True, 'assets/previews/HERO-after.jpg')
