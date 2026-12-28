"""Lay the missing dark areas back behind sprites whose blacks are transparent.

Usage: python3 scripts/back_sprites.py <asset dir> <name>:<radius> [...]
Reads <name>.webp, writes <name>_solid.webp. Originals are never modified.
Radius is the largest gap (px) that counts as "inside the body".
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

DARK = (12, 9, 17)
PAD = 16


def dilate(mask: np.ndarray, radius: int) -> np.ndarray:
    """Grow a boolean mask with a round brush, so filled corners stay round."""
    out = np.zeros_like(mask)
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            if dx * dx + dy * dy <= radius * radius + 1:
                out |= np.roll(mask, (dy, dx), (0, 1))
    return out


def back(directory: Path, name: str, radius: int) -> None:
    art = Image.open(directory / f"{name}.webp").convert("RGBA")
    alpha = np.pad(np.array(art.getchannel("A")), PAD)
    closed = ~dilate(~dilate(alpha > 70, radius), radius)
    # Fill everything the outside cannot reach.
    filled = Image.fromarray(closed.astype("uint8") * 255).copy()
    ImageDraw.floodfill(filled, (0, 0), 128)
    solid = np.array(filled) != 128
    # Pull in 1px and soften so no dark rim shows outside the drawing.
    solid = ~dilate(~solid, 1)
    mask = Image.fromarray(solid.astype("uint8") * 255).filter(ImageFilter.GaussianBlur(0.6))
    mask = mask.crop((PAD, PAD, PAD + art.width, PAD + art.height))
    base = Image.new("RGBA", art.size, (*DARK, 0))
    base.putalpha(mask)
    base.alpha_composite(art)
    base.save(directory / f"{name}_solid.webp", quality=92, method=6)


if __name__ == "__main__":
    folder, *items = sys.argv[1:]
    for item in items:
        sprite, size = item.split(":")
        back(Path(folder), sprite, int(size))
