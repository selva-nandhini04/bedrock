"""Build site logo assets from the client's horizontal colour logo (artwork on black).

Usage: python tools/logo2.py <source.png>

Writes:
  assets/logo-h-dark.png   original colours on transparent, for dark backgrounds
  assets/logo-h-light.png  colour version for light backgrounds: white/grey parts become
                           navy (subtitle slate); blue steel and orange accent keep their colour
  assets/mark-dark.png     mark only (steel frame + BR), original colours
  assets/mark-light.png    mark only, light-background colours
  favicon set              light mark on a white rounded tile
"""
import sys
import numpy as np
from PIL import Image, ImageDraw

src = Image.open(sys.argv[1]).convert('RGB')
a = np.asarray(src).astype(np.float32)
H, W, _ = a.shape

# black -> transparent: alpha from brightness, colour un-premultiplied
mx = a.max(axis=2)
alpha = np.clip((mx - 16) / (255 - 16), 0, 1)
col = np.clip(a / np.maximum(alpha[..., None], 1e-3), 0, 255)
col[alpha == 0] = 0

on = alpha > 0.05
ys, xs = np.where(on)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
pad = 6
box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad + 1), min(H, y1 + pad + 1))

# divider: the first thin, tall vertical rule after the mark
tall = (alpha > 0.4).sum(axis=0) > (y1 - y0) * 0.55
divider = None
x = x0
while x < x1:
    if tall[x]:
        run = x
        while run < x1 and tall[run]:
            run += 1
        # the divider is a lone rule: nearly empty columns a little way either side
        side = lambda c: (alpha[:, c] > 0.3).sum() < (y1 - y0) * 0.1
        if run - x < 16 and side(max(x0, x - 12)) and side(min(x1, run + 12)):
            divider = (x + run) // 2
            break
        x = run
    x += 1
assert divider, 'divider not found'

# subtitle starts below the first empty row band under BEDROCK
rows = (alpha[:, divider + 20:] > 0.3).sum(axis=1)
mid = y0 + (y1 - y0) // 2
sub_top = next(y for y in range(mid, y1) if rows[y] == 0)

cmax = col.max(axis=2)
sat = (cmax - col.min(axis=2)) / np.maximum(cmax, 1)
neutral = sat < 0.28


def rgba(c, al):
    return Image.fromarray(np.dstack([c, al * 255]).astype(np.uint8), 'RGBA')


navy = np.array([10, 33, 82], np.float32)
slate = np.array([84, 94, 116], np.float32)
lc = col.copy()
yy, xx = np.mgrid[0:H, 0:W]
lc[neutral] = navy
lc[neutral & (yy > sub_top) & (xx > divider + 10)] = slate
# saturated (blue steel, orange accent): keep hue, full strength on light backgrounds
la = np.where(neutral, alpha, np.clip(alpha * 1.7, 0, 1))
lc[~neutral] = lc[~neutral] * 0.86  # slightly deeper blue for contrast on white

dark = rgba(col, alpha)
light = rgba(lc, la)


def save_h(img, path, h):
    img = img.crop(box)
    w = round(img.width * h / img.height)
    img.resize((w, h), Image.LANCZOS).save(path, optimize=True)
    return w


print('logo', save_h(dark, 'assets/logo-h-dark.png', 200), 200, 'divider', divider)
save_h(light, 'assets/logo-h-light.png', 200)

mbox = (box[0], box[1], divider - 18, box[3])
mark_d = dark.crop(mbox)
mark_d = mark_d.crop(mark_d.getbbox())
mark_l = light.crop(mbox)
mark_l = mark_l.crop(mark_l.getbbox())
mark_d.save('assets/mark-dark.png', optimize=True)
mark_l.save('assets/mark-light.png', optimize=True)


def icon(size, art, pad_ratio, radius_ratio, bg=(255, 255, 255, 255)):
    out = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * radius_ratio), fill=255)
    out.paste(Image.new('RGBA', (size, size), bg), (0, 0), mask)
    inner = int(size * (1 - 2 * pad_ratio))
    s = min(inner / art.width, inner / art.height)
    r = art.resize((max(1, round(art.width * s)), max(1, round(art.height * s))), Image.LANCZOS)
    out.alpha_composite(r, ((size - r.width) // 2, (size - r.height) // 2))
    return out


icon(512, mark_l, 0.08, 0.22).save('assets/favicon-512.png', optimize=True)
icon(32, mark_l, 0.03, 0.22).save('assets/favicon-32.png', optimize=True)
icon(256, mark_l, 0.04, 0.22).save('assets/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
icon(180, mark_l, 0.1, 0.0).save('assets/apple-touch-icon.png', optimize=True)
print('done')
