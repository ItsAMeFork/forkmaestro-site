"""Remove leftover magenta chroma-key pixels from a sprite.

Usage: python3 scripts/clean_key.py <asset dir> <name> [...]
Reads <name>.webp, writes <name>_clean.webp. Originals are never modified.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image

for name in sys.argv[2:]:
    folder = Path(sys.argv[1])
    px = np.array(Image.open(folder / f"{name}.webp").convert("RGBA")).astype(int)
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    spill = np.minimum(r, b) - g  # High only where red and blue both beat green.
    px[spill > 25, 3] = 0
    mild = (spill > 8) & (spill <= 25)
    for channel in (0, 2):
        px[..., channel] = np.where(mild, np.minimum(px[..., channel], g + 8), px[..., channel])
    out = Image.fromarray(px.astype("uint8"), "RGBA")
    out.save(folder / f"{name}_clean.webp", lossless=True, method=6)
