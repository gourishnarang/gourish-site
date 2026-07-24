import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
W, H = 1600, 900; vh = H / 100

def load(p): return Image.open(p).convert('RGBA')
def cover(img, w, h):
    s = max(w/img.width, h/img.height); return img.resize((int(img.width*s), int(img.height*s)))

bg = Image.open('assets/img/hero-bg.jpg').convert('RGBA'); bg = cover(bg, W, H)
canvas = Image.new('RGBA', (W, H)); canvas.paste(bg, ((W-bg.width)//2, (H-bg.height)//2))

figh = int(0.88*H); top = int(0.06*H)
L = load('assets/img/hero-figure-left.webp'); Lw = int(figh*L.width/L.height); L = L.resize((Lw, figh))
R = load('assets/img/hero-figure-right.webp'); Rw = int(figh*R.width/R.height); R = R.resize((Rw, figh))
lx = int(0.5*W - 64.3*vh)
rx = int(0.5*W + 61.2*vh - Rw)
canvas.alpha_composite(L, (lx, top))
canvas.alpha_composite(R, (rx, top))

fol = load('assets/img/hero-foliage.webp'); cw = int(W*1.08); s = cw/fol.width; fol = fol.resize((cw, int(fol.height*s)))
canvas.alpha_composite(fol, (int(-W*0.04), H-fol.height+int(H*0.06)))
canvas = canvas.convert('RGB')

# star-flare spark at (0.5, 0.137)
arr = np.asarray(canvas).astype(np.float32)
sx, sy = W*0.5, H*0.137
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
d = np.hypot(xx-sx, yy-sy)
core = np.exp(-(d**2)/(2*30**2))
for c in range(3): arr[..., c] = arr[..., c]*(1-core) + 255*core
halo = np.exp(-(d**2)/(2*90**2))
for c, v in zip(range(3), (255, 90, 175)):
    arr[..., c] = 255-(255-arr[..., c])*(1-0.6*halo)
def streak(ang, length, thick, peak):
    ca, sa = np.cos(ang), np.sin(ang); u = (xx-sx)*ca+(yy-sy)*sa; v = -(xx-sx)*sa+(yy-sy)*ca
    s = np.exp(-(u**2)/(2*length**2))*np.exp(-(v**2)/(2*thick**2))
    for c, val in zip(range(3), (255, 245, 250)): arr[..., c] = arr[..., c]*(1-peak*s)+val*peak*s
streak(0, 150, 1.6, 0.85); streak(np.pi/2, 90, 1.6, 0.7)
canvas = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
canvas.save('assets/previews/verify-hero.jpg', quality=90)

# overlap report
la, ra = np.asarray(L)[:,:,3]>150, np.asarray(R)[:,:,3]>150
# rightmost opaque col of L on canvas, leftmost of R
lcols = np.where(la.any(axis=0))[0]; rcols = np.where(ra.any(axis=0))[0]
L_right = lx + lcols.max(); R_left = rx + rcols.min()
print(f'L right edge x={L_right}, R left edge x={R_left}, gap={R_left-L_right}px (neg=overlap)')
print('saved verify-hero.jpg')
