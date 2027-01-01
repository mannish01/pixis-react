# @mannish01/pixis-react website

A dark editorial showcase for the **Pixis React** library — 935
icons on a strict grid, with glassy black surfaces and white type: 316 pixel-art
icons at 16×16 plus 397 monochrome pixelated brand marks and 222 brand-color
variants at 32×32 (24 editing apps, 206 developer tools, 145 domains/services, and
22 messaging tools). Search, preview, copy code, or
download any SVG. Switch to light with the sun/moon button in the navbar; the
choice is remembered on this device.

## Run locally

```bash
npm run dev
```

Open http://localhost:3003

## Deploy

The site is deployed as a static export to GitHub Pages:

<https://mannish01.github.io/pixis-react/>

`.github/workflows/deploy-pages.yml` builds with `NEXT_EXPORT=1`,
`NEXT_PUBLIC_BASE_PATH=/pixis-react`, and
`NEXT_PUBLIC_SITE_URL=https://mannish01.github.io/pixis-react`, then uploads
`website/out` with the Pages workflow. The Pages source is `main` at `/`.

## Install as an app

The site is a progressive web app. `public/manifest.webmanifest` defines the
`pixis` standalone app, and `public/sw.js` caches the app shell plus runtime
assets for offline use. The footer includes an **Install app** button where the
browser supports it; on iPhone use Share → Add to Home Screen, and on Android or
desktop use the browser menu → Install app.

## Features

- **935 icons**: 316 pixel-art icons from Heroicons (MIT licensed) at 16×16,
  plus 397 monochrome brand marks from Simple Icons (CC0-1.0) and Devicons (MIT)
  at 32×32 (24 editing apps, 206 developer tools, 145 domains/services, and
  22 messaging tools), plus 222 Devicons color variants with native palettes
- Asymmetrical hero: Instrument Serif headline, mono wordmark, live code specimen,
  and floating icon previews
- Icon marquee, scroll reveals, count-up stats, and restrained motion
  (`prefers-reduced-motion` disables decorative motion)
- **Live search** that ignores hyphens (`bars2` finds `Bars2`)
- **Preview modal** with a 160px pixel-grid preview, usage snippet, component source,
  copy SVG/component with inline confirmation, and SVG download
- **Spotlight grid** with pointer-following hover glow, loading skeletons, and an
  empty state
- **Install section** with a copyable `npm install @mannish01/pixis-react` command and
  usage/package examples
- Modern sticky navbar with scroll-aware active links, command search
  (`/` or `⌘K`), copyable install command, and a mobile menu; responsive from
  mobile to wide desktop
- **Light/dark theme** with a sun/moon navbar control, persisted in
  `localStorage` and applied before first paint
- **`/docs` documentation route**: grouped sections, a sticky section index that
  stays on screen while the notes scroll, live section search, and a mobile
  contents drawer
- Static prerendered route; icons load from a static manifest

## Regenerate the icon manifest

The manifest maps generated components back to their SVG sources:

```bash
cd ../icons
node scripts/generate-manifest.js
cp scripts/icons-manifest.json ../website/public/icons-manifest.json
```

The generator matches components to SVGs by PascalCase filename, so icons with
numbers or acronyms (`Bars2`, `XMark`) resolve correctly.

## Pixel art pipeline

Icons are true 16×16 pixel art generated from the Heroicons sources. The 397
monochrome brand marks are 32×32 pixel art generated from Simple Icons and
Devicons monochrome exports; the 41 color variants are generated from Devicons
color exports with their palettes preserved:

```bash
cd ../icons
python3 scripts/pixelate.py --backup   # rsvg-convert + Pillow, 16×16
python3 scripts/pixelate.py --size 32 --input assets/brands-src/svg \
  --output assets/brands/svg  # 32×32 monochrome brand marks
python3 scripts/pixelate_color.py <source.svg> <name>Color.svg  # color variant
npm run build:icons
npm run build
```

Pixel smooth originals live in `.backup/svg-smooth/`; brand sources live in
`assets/brands-src/svg/`, with generated 32×32 outputs in `assets/brands/svg/`.
The converter is idempotent and
fails if any icon is blank or missing its source. Brand logos are included by
`build:icons`; regenerate the manifest after converting.

## Build the npm package

The website is a showcase; the installable package lives in `../icons`:

```bash
cd ../icons
npm run build        # tsup: CJS + ESM + type declarations
npm pack             # creates mannish01-pixis-react-0.6.0.tgz
```

The package exposes 935 icons plus the `Icon` wrapper (`name="arrow-down"` or
`name="ArrowDown"`), with working `dist/index.js` and `dist/index.mjs` entry
points. Monochrome brand marks are 32×32 pixel-art marks (397, including 145
domain/service logos and 22 messaging tools); the 222 color variants carry native
palettes; pixel icons are 16×16.

## Build for production

```bash
npm run build
npm start
```

## License

Pixel icons sourced from Heroicons (MIT). Brand marks from Simple Icons
(CC0-1.0) and Devicons (MIT); brand names and logos remain trademarks of their
respective owners. Website and package code are MIT.