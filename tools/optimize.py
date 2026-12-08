"""Resize and compress photos in img/_raw into img/ (longest side 2000 px, progressive JPEG)."""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
raw, out = root / 'img' / '_raw', root / 'img'
for src in sorted(raw.glob('*.jpg')):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    im.thumbnail((2000, 2000), Image.LANCZOS)
    dest = out / src.name
    im.save(dest, 'JPEG', quality=78, optimize=True, progressive=True)
    print(f'{src.name}: {im.width}x{im.height}, {dest.stat().st_size // 1024} KB')
