"""Build site logo assets from the client's horizontal logo (white artwork on black).

Usage: python tools/logo2.py <source.png>
Writes assets/logo-h-dark.png (white, for dark backgrounds), assets/logo-h-light.png
(navy, for light backgrounds), assets/mark-white.png, and the favicon set (full mark on navy).
"""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

src = Image.open(sys.argv[1]).convert('RGB')
a = np.asarray(src).astype(np.float32)
H, W, _ = a.shape

# black -> transparent: alpha from brightness, colour un-premultiplied
mx = a.max(axis=2)
alpha = np.clip((mx - 14) / (255 - 14), 0, 1)
col = np.clip(a / np.maximum(alpha[..., None], 1e-3), 0, 255)
col[alpha == 0] = 0

ys, xs = np.where(alpha > 0.05)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
pad = 6
box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad + 1), min(H, y1 + pad + 1))

orange = (col[..., 0] - col[..., 2] > 60) & (alpha > 0.05)

# divider between mark and wordmark; gap between BEDROCK and the subtitle
divider = 752
rows = (alpha[:, divider + 20:] > 0.3).sum(axis=1)
band = [y for y in range(y0, y1) if rows[y] == 0]
sub_top = max([y for y in band if y < y0 + (y1 - y0) * 0.8] or [int(y0 + (y1 - y0) * 0.62)])


def rgba(c, al):
    return Image.fromarray(np.dstack([c, al * 255]).astype(np.uint8), 'RGBA')


dark = rgba(col, alpha).crop(box)

navy = np.array([10, 33, 82], np.float32)
slate = np.array([84, 94, 116], np.float32)
lc = np.empty_like(col)
lc[:] = navy
yy, xx = np.mgrid[0:H, 0:W]
lc[(yy > sub_top) & (xx > divider + 10)] = slate
lc[orange] = col[orange]
light = rgba(lc, alpha).crop(box)


def save_h(img, path, h):
    w = round(img.width * h / img.height)
    img.resize((w, h), Image.LANCZOS).save(path, optimize=True)
    return w


print('logo', save_h(dark, 'assets/logo-h-dark.png', 200), 200)
save_h(light, 'assets/logo-h-light.png', 200)

# mark (buildings + BR) only, white
mark = rgba(col, alpha).crop((box[0], box[1], divider - 20, box[3]))
mark.crop(mark.getbbox()).save('assets/mark-white.png', optimize=True)

# favicon art: the B and R letters only (drop the building fragments that touch the crop)
bx0 = 276
sub_a = alpha[box[1]:box[3], bx0:divider - 20].copy()
lab, n = ndimage.label(sub_a > 0.25)
sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > sizes.max() * 0.25])
keep = ndimage.binary_dilation(keep, iterations=2)
br = rgba(col[box[1]:box[3], bx0:divider - 20], sub_a * keep)
br = br.crop(br.getbbox())
fav = mark.crop(mark.getbbox())  # favicon uses the full new mark: buildings + BR


def icon(size, art, pad_ratio, radius_ratio):
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * radius_ratio), fill=255)
    out.paste(Image.new('RGBA', (size, size), (10, 33, 82, 255)), (0, 0), mask)
    inner = int(size * (1 - 2 * pad_ratio))
    s = min(inner / art.width, inner / art.height)
    r = art.resize((max(1, round(art.width * s)), max(1, round(art.height * s))), Image.LANCZOS)
    out.alpha_composite(r, ((size - r.width) // 2, (size - r.height) // 2))
    return out


icon(512, fav, 0.09, 0.22).save('assets/favicon-512.png', optimize=True)
icon(32, fav, 0.04, 0.22).save('assets/favicon-32.png', optimize=True)
icon(256, fav, 0.05, 0.22).save('assets/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
icon(180, fav, 0.12, 0.0).save('assets/apple-touch-icon.png', optimize=True)
print('done')
