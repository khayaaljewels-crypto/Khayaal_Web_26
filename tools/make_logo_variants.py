"""Create responsive WebP renditions of the transparent logo (master PNG is untouched).
Usage: python -I tools/make_logo_variants.py public/images/khayaal-logo-transparent.png
"""
import sys, os
from PIL import Image

src = sys.argv[1]
base = os.path.splitext(src)[0]
img = Image.open(src).convert("RGBA")
for width in (480, img.width):
    h = round(img.height * width / img.width)
    variant = img if width == img.width else img.resize((width, h), Image.LANCZOS)
    path = f"{base}-{width}.webp"
    # Lossy WebP at q=92 keeps alpha lossless-quality for thin strokes while staying small.
    variant.save(path, "WEBP", quality=92, method=6, alpha_quality=100)
    print(path, variant.size, os.path.getsize(path), "bytes")
