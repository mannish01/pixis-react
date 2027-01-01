#!/usr/bin/env python3
"""Convert a colored SVG to a 32x32 pixel grid, preserving its palette.

Each grid cell picks the most common fully opaque color in that cell, so the
output stays a small set of brand colors with hard pixel edges. Requires
rsvg-convert and Pillow.

Usage:
  python3 scripts/pixelate_color.py input.svg output.svg
"""
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

from PIL import Image

SIZE = 32
RENDER = 768
THRESHOLD = 128


def render(svg_path: Path, render: int = RENDER) -> Image.Image:
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "icon.png"
        src = Path(tmp) / "icon.svg"
        src.write_text(svg_path.read_text(encoding="utf-8"), encoding="utf-8")
        subprocess.run(
            ["rsvg-convert", "-w", str(render), "-h", str(render), "-o", str(png), str(src)],
            check=True,
        )
        return Image.open(png).convert("RGBA")


def cell_colors(img: Image.Image, size: int = SIZE):
    """Return the most common opaque color in each grid cell."""
    w, h = img.size
    px = img.load()
    grid = []
    for gy in range(size):
        row = []
        for gx in range(size):
            x0, x1 = round(gx * w / size), round((gx + 1) * w / size)
            y0, y1 = round(gy * h / size), round((gy + 1) * h / size)
            counts = Counter()
            for y in range(y0, max(y1, y0 + 1)):
                for x in range(x0, max(x1, x0 + 1)):
                    r, g, b, a = px[x, y]
                    if a >= THRESHOLD:
                        counts[(r, g, b)] += 1
            if counts:
                row.append("#%02X%02X%02X" % counts.most_common(1)[0][0])
            else:
                row.append(None)
        grid.append(row)
    return grid


def to_svg(grid, size: int = SIZE) -> str:
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
        'fill="currentColor" shape-rendering="crispEdges" aria-hidden="true" '
        'data-slot="icon">'
    ]
    # Emit horizontal runs, merging adjacent cells of the same color.
    for y, row in enumerate(grid):
        x = 0
        while x < size:
            color = row[x]
            if color is None:
                x += 1
                continue
            start = x
            while x < size and row[x] == color:
                x += 1
            parts.append(
                f'  <rect x="{start}" y="{y}" width="{x - start}" height="1" fill="{color}"/>'
            )
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: pixelate_color.py input.svg output.svg", file=sys.stderr)
        return 2
    src, dst = Path(sys.argv[1]), Path(sys.argv[2])
    grid = cell_colors(render(src))
    if not any(cell for row in grid for cell in row):
        print(f"blank: {src}", file=sys.stderr)
        return 1
    dst.write_text(to_svg(grid), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())