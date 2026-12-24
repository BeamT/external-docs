#!/usr/bin/env python3
"""Darken and thicken the line work of CAD renders so they survive printing.

    _tools/darken-lines.py IMAGE.png [IMAGE.png ...]

Edits each file in place. Run it ONCE on a fresh render (after any
orange-highlight.py pass); running it again thickens the lines again.
Orange highlights keep their colour. Not for app screenshots or photos.
Needs Pillow and numpy.
"""
import sys

import numpy as np
from PIL import Image, ImageFilter


def darken(path):
    img = Image.open(path).convert("RGB")
    rgb = np.asarray(img).astype(float)
    colored = (rgb.max(axis=2) - rgb.min(axis=2)) > 40

    # Thicken: each pixel takes the darkest neighbour. Only 3px: wider clogs
    # fine detail (heatsink fins, lettering) into solid black.
    gray = img.convert("L").filter(ImageFilter.MinFilter(3))
    v = np.asarray(gray).astype(float) / 255

    # Darken: pull the grays toward black, leave white paper white.
    v = np.clip(v / 0.98, 0, 1) ** 3.2
    out = np.repeat((v * 255)[:, :, None], 3, axis=2)

    # Put the orange back, with the thickened dark lines kept on top of it.
    line = np.asarray(gray) < 110
    keep = colored & ~line
    out[keep] = rgb[keep]
    Image.fromarray(out.round().astype(np.uint8)).save(path, optimize=True)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for p in sys.argv[1:]:
        darken(p)
