#!/usr/bin/env python3
"""Convert every SVG in assets/svg to true 16x16 pixel art.

Requires: rsvg-convert (librsvg) and Pillow.
Each icon is rendered at 512x512, the alpha channel is box-downsampled to 16x16,
and cells with >50% coverage become pixels. Output uses integer-coordinate,
1-pixel-tall rectangles so the result is hard-edged pixel art.

Usage:
  python3 scripts/pixelate.py --backup      # keep smooth originals in .backup/svg-smooth
  python3 scripts/pixelate.py --dry-run     # report only
"""

import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SVG_DIR = ROOT / "assets" / "svg"
BACKUP_DIR = ROOT / ".backup" / "svg-smooth"
SIZE = 16
RENDER = 512
THRESHOLD = 0.5


def raster_alpha(svg_path: Path, render: int = RENDER) -> Image.Image:
    """Render an SVG and return its 512x512 alpha channel."""
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "icon.png"
        src = Path(tmp) / "icon.svg"
        svg = svg_path.read_text(encoding="utf-8").replace(
            'fill="currentColor"', 'fill="#000"'
        )
        src.write_text(svg, encoding="utf-8")
        subprocess.run(
            ["rsvg-convert", "-w", str(render), "-h", str(render), "-o", str(png), str(src)],
            check=True,
        )
        return Image.open(png).convert("RGBA").getchannel("A")


def to_mask(alpha: Image.Image, size: int = SIZE) -> list[list[int]]:
    """Rasterize an alpha channel to a binary mask at the requested grid size."""
    small = alpha.resize((size, size), Image.Resampling.BOX)
    px = small.load()
    cut = int(THRESHOLD * 256)
    return [[1 if px[x, y] > cut else 0 for x in range(size)] for y in range(size)]


def to_svg(mask: list[list[int]], size: int = SIZE) -> str:
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
        'fill="currentColor" shape-rendering="crispEdges" aria-hidden="true" '
        'data-slot="icon">'
    ]
    for y, row in enumerate(mask):
        x = 0
        while x < size:
            if not row[x]:
                x += 1
                continue
            start = x
            while x < size and row[x]:
                x += 1
            parts.append(
                f'  <rect x="{start}" y="{y}" width="{x - start}" height="1"/>'
            )
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--backup", action="store_true", help="copy originals before overwriting")
    parser.add_argument("--dry-run", action="store_true", help="report only")
    parser.add_argument("--size", type=int, default=SIZE, help="output grid size (default: 16)")
    parser.add_argument("--input", default=str(SVG_DIR), help="input SVG folder")
    parser.add_argument("--output", default=None, help="output SVG folder (default: input)")
    parser.add_argument("--backup-dir", default=None, help="backup folder")
    args = parser.parse_args()

    size = args.size
    input_dir = Path(args.input)
    output_dir = Path(args.output) if args.output else input_dir
    backup_dir = Path(args.backup_dir) if args.backup_dir else BACKUP_DIR

    files = sorted(input_dir.glob("*.svg"))
    if not files:
        print(f"✗ no SVG files found in {input_dir}", file=sys.stderr)
        return 1

    if args.backup and not args.dry_run:
        backup_dir.mkdir(parents=True, exist_ok=True)
        for path in files:
            destination = backup_dir / path.name
            if not destination.exists():
                shutil.copy2(path, destination)

    total_pixels = 0
    blank: list[str] = []
    failures: list[str] = []

    for path in files:
        target = output_dir / path.name
        try:
            original = to_mask(raster_alpha(path), size)
            if not any(any(row) for row in original):
                blank.append(path.name)
                continue

            if args.dry_run:
                total_pixels += sum(map(sum, original))
                continue

            output = to_svg(original, size)
            target.write_text(output, encoding="utf-8")

            # Round-trip check: the written file must rasterize to the same mask.
            written = to_mask(raster_alpha(target), size)
            if written != original:
                failures.append(path.name)
        except Exception as exc:  # noqa: BLE001
            failures.append(f"{path.name}: {exc}")

    if args.dry_run:
        print(f"✓ {len(files)} icons would be pixelated ({total_pixels} total pixels)")
        return 0

    if blank or failures:
        if blank:
            print(f"✗ blank icons: {', '.join(blank)}", file=sys.stderr)
        if failures:
            print(f"✗ failures: {', '.join(failures)}", file=sys.stderr)
        return 1

    print(f"✓ pixelated {len(files)} icons into {size}x{size} art")
    if args.backup and not args.dry_run:
        try:
            print(f"✓ originals backed up in {backup_dir.relative_to(ROOT)}")
        except ValueError:
            print(f"✓ originals backed up in {backup_dir}")
    else:
        print(f"✓ source: {input_dir} → output: {output_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())