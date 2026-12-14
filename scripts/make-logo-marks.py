"""Turn the logos in public/company/ into single-color marks for the "Trusted by" wall.

Each logo is a square tile with its own background. This keeps only the shape, in the
alpha channel of a PNG written to public/company/marks/, so the site can paint it in the
current text color (see .logo-mark in src/style.css).

Usage (needs Pillow and numpy):  python3 scripts/make-logo-marks.py
Then point the company's `logo` in src/data/portfolio.js to /company/marks/<file>.png.
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "company"
OUT = SRC / "marks"

# Opacity grows with a pixel's color distance from the background (median of the border).
LOW, HIGH = 18.0, 110.0  # distance where a pixel starts to show / becomes fully opaque

# Logos where distance from one background color doesn't work: map lightness to opacity
# instead, as (lightness points, opacity points).
LIGHTNESS_MAPPED = {
    # Dark hexagon around a pastel cube: hexagon solid, darker left face as a tint, light faces cut out.
    "pertimm_logo.jpeg": ([0.0, 0.25, 0.50, 0.68, 0.74, 1.0], [1.0, 1.0, 0.35, 0.35, 0.0, 0.0]),
    # White cloud and text on a blue gradient (lightest corner ~0.68): keep only the white.
    "consult_and_co_digital_logo.jpeg": ([0.0, 0.71, 0.84, 1.0], [0.0, 0.0, 1.0, 1.0]),
}


def to_mark(path: Path) -> Image.Image:
    img = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    if path.name in LIGHTNESS_MAPPED:
        lightness = (0.2126 * img[..., 0] + 0.7152 * img[..., 1] + 0.0722 * img[..., 2]) / 255
        alpha = np.interp(lightness, *LIGHTNESS_MAPPED[path.name])
    else:
        border = np.concatenate([img[0], img[-1], img[:, 0], img[:, -1]])
        background = np.median(border, axis=0)
        distance = np.sqrt(((img - background) ** 2).sum(axis=2))
        alpha = np.clip((distance - LOW) / (HIGH - LOW), 0, 1)

    # Trim to the visible shape, keeping a 2px margin.
    ys, xs = np.where(alpha > 0.06)
    top, bottom = max(ys.min() - 2, 0), min(ys.max() + 3, alpha.shape[0])
    left, right = max(xs.min() - 2, 0), min(xs.max() + 3, alpha.shape[1])
    alpha = alpha[top:bottom, left:right]

    rgba = np.zeros((*alpha.shape, 4), dtype=np.uint8)
    rgba[..., :3] = 255
    rgba[..., 3] = (alpha * 255).round().astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for path in sorted(SRC.iterdir()):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        mark = to_mark(path)
        target = OUT / f"{path.stem}.png"
        mark.save(target, optimize=True)
        print(f"{path.name:28} -> {target.relative_to(ROOT)}  ({mark.width}x{mark.height})")
