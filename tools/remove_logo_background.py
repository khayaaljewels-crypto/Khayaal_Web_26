"""Remove the flat beige background from the Khayaal logo and export a transparent PNG.

The logo is a single brown ink on a uniform beige field, so every pixel is
(almost exactly) a blend:  pixel = bg*(1-a) + ink*a.  We solve for the coverage `a`
by projecting each pixel onto the bg->ink colour axis. That:
  * produces true anti-aliased alpha (smooth edges, fine hairlines preserved),
  * ignores JPEG chroma noise (only the component along the ink axis is used),
  * leaves no beige halo, because the output RGB is the pure ink colour everywhere.
No generative AI, no redrawing -- the shape comes entirely from the original pixels.

Usage:  python -I tools/remove_logo_background.py <source.jpg> <output.png>
"""
import sys
import numpy as np
from PIL import Image

NOISE_FLOOR = 0.035   # alpha below this is JPEG ringing, not ink
PAD = 6               # transparent margin kept around the artwork (px)


def main(src, dst):
    img = Image.open(src).convert("RGB")
    px = np.asarray(img).astype(np.float64)
    h, w, _ = px.shape

    # Background colour: median of a 40px frame around the canvas.
    frame = np.concatenate([px[:40].reshape(-1, 3), px[-40:].reshape(-1, 3),
                            px[:, :40].reshape(-1, 3), px[:, -40:].reshape(-1, 3)])
    bg = np.median(frame, axis=0)

    # Ink colour: median of the most-saturated 0.5% of pixels (fully covered stroke cores).
    dist = np.linalg.norm(px - bg, axis=2)
    core = px[dist >= np.percentile(dist, 99.5)]
    ink = np.median(core, axis=0)

    axis = bg - ink
    alpha = ((bg - px) @ axis) / (axis @ axis)        # 0 = background, 1 = full ink
    alpha = np.clip(alpha, 0.0, 1.0)
    alpha[alpha < NOISE_FLOOR] = 0.0
    alpha[alpha > 0.985] = 1.0

    out = np.empty((h, w, 4), dtype=np.uint8)
    out[..., :3] = np.round(ink).astype(np.uint8)      # pure ink colour -> no halo
    out[..., 3] = np.round(alpha * 255).astype(np.uint8)

    ys, xs = np.where(out[..., 3] > 0)
    x0, x1 = max(xs.min() - PAD, 0), min(xs.max() + PAD + 1, w)
    y0, y1 = max(ys.min() - PAD, 0), min(ys.max() + PAD + 1, h)
    cropped = out[y0:y1, x0:x1]

    Image.fromarray(cropped, "RGBA").save(dst, format="PNG", optimize=True)
    print(f"bg={bg.round(1).tolist()} ink={ink.round(1).tolist()}")
    print(f"crop box x[{x0},{x1}) y[{y0},{y1}) -> {cropped.shape[1]}x{cropped.shape[0]} px (source {w}x{h})")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
