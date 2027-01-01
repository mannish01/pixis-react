# @mannish01/pixis-react

An icon library for React with three kinds of marks:

- **316 pixel-art icons** derived from **Heroicons** (MIT licensed), drawn on a
  strict 16×16 grid.
- **397 monochrome brand marks** from [Simple Icons](https://simpleicons.org/)
  (CC0-1.0) and [Devicons](https://devicons.io/) (MIT), pixelated as 32×32
  marks: 24 editing apps, 206 developer tools, 145 domains/services, and 22
  messaging tools.
- **222 brand-color variants** from Devicons, pixelated to 32×32 with their native
  palettes preserved.

## Install

```bash
npm install @mannish01/pixis-react
# or
yarn add @mannish01/pixis-react
```

## Usage

```tsx
import { Home, Settings, User, Figma } from "@mannish01/pixis-react";

export function App() {
  return (
    <nav>
      <Home size={24} color="#ff3e00" aria-label="Home" />
      <Settings size={24} aria-label="Settings" />
      <User size={24} aria-label="Profile" />
      <Figma size={32} color="#ff3e00" aria-label="Figma" />
    </nav>
  );
}
```

Or use the wrapper component:

```tsx
import { Icon } from "@mannish01/pixis-react";

<Icon name="home" size={24} aria-label="Home" />
<Icon name="figma" size={32} color="#ff3e00" aria-label="Figma" />
<Icon name="git-hub" size={32} color="#ff3e00" aria-label="GitHub" />
```

The wrapper accepts any icon name in kebab-case or PascalCase
(`name="arrow-down"` or `name="ArrowDown"`, `name="figma"` or `name="Figma"`).
Brand kebab names include hyphens: GitHub is `git-hub`, Next.js is `next-js`,
and TypeScript is `type-script`.

## Pixel art and brand marks

Pixel icons follow these rules:

- `viewBox="0 0 16 16"` — 16×16 pixel grid.
- `fill="currentColor"` — icons inherit text color automatically.
- `shapeRendering="crispEdges"` — no anti-aliasing, sharp pixels.
- `width`/`height` controlled by the `size` prop.

Monochrome brand marks are single-color pixel-art marks:

- `viewBox="0 0 32 32"` — 32×32 pixel grid.
- `fill="currentColor"` — single-color marks that inherit text color.
- `shapeRendering="crispEdges"` — no anti-aliasing, sharp pixels.
- Default `size` is 32. Use sizes that are multiples of 32 (32, 64, 96, 128…);
  pass `color` or set CSS `color` to customize them.

Brand-color variants are named with a `Color` suffix (for example
`SlackColor`). They keep the Devicons palette (`#36C5F0`, `#2EB67D`, …) and
should not be recolored as one flat color; their `color` prop only affects the
root, not the painted pixels.

## Adding new icons

Pixel icons go in `assets/svg/`; brand sources (24×24 Simple Icons) go in
`assets/brands-src/svg/`, and their generated 32×32 pixel outputs go in
`assets/brands/svg/`. Then run:

```bash
npm run build:icons   # generates React components from both SVG folders
npm run build         # builds CJS + ESM + types
```

The script auto-generates:

- `src/icons/*.tsx` — one React component per icon
- `src/icons/index.ts` — barrel export (tree-shakable)
- `src/types.ts` — `IconName` union type for the `<Icon name="...">` wrapper

`scripts/pixelate.py` handles monochrome grids and `scripts/pixelate_color.py`
handles Devicons color exports. Keep the smooth originals in `.backup/` if you
want to regenerate them, and run:

```bash
python3 scripts/pixelate.py --backup   # 16×16 icons in assets/svg/
python3 scripts/pixelate.py --size 32 --input assets/brands-src/svg \
  --output assets/brands/svg  # 32×32 monochrome brand marks
python3 scripts/pixelate_color.py <source.svg> <name>Color.svg  # color variant
npm run build:icons
npm run build
```

## Included icons (935)

**316 Heroicons pixel-art icons** at 16×16: arrows, bells, books, calendars,
cameras, charts, checkmarks, clouds, code, currency, devices, documents, folders,
hearts, homes, links, locks, mail, maps, menu, moons, music, phones,
play/pause, plus/minus, search, settings, shields, stars, suns, trash, users,
wifi, and more.

**397 monochrome brand marks plus 222 brand-color variants** at 32×32: 24 editing apps (Adobe Photoshop, Illustrator,
InDesign, Premiere Pro, After Effects, Lightroom, Audition; Figma, Sketch,
Affinity Photo, Affinity Designer, Affinity Publisher, CorelDRAW, GIMP, Krita,
Inkscape, Canva, Photopea, Pixlr, DaVinci Resolve, Audacity, Blender, Pro Tools,
Ableton Live) and 206 developer tools (GitHub, Gitlab, Bitbucket, Git, Docker,
Kubernetes, Node.js, React, Next.js, TypeScript, JavaScript, Vite, Webpack,
Tailwind CSS, Postman, npm, Yarn, Homebrew, ESLint, Prettier, Vim, GitHub
Copilot, GNU Bash, and VSCodium), plus 145 domain/service logos and 22 messaging
tools (Slack, Gitter, Intercom, Microsoft Teams, and NATS). The 222 Devicons
color variants add native palettes to selected social, messaging, and
developer-tool marks. They cover browsers/search, social/messaging,
media/streaming, cloud/dev/infrastructure, productivity, e-commerce/finance,
creative/portfolio, and email/domains, including Google, Google Chrome,
YouTube, Notion, Shopify, Stripe, Vercel, and DigitalOcean.

## Pixel art

Pixel icons are true 16×16 pixel art, generated from the Heroicons sources:

```bash
python3 scripts/pixelate.py --backup   # requires rsvg-convert + Pillow
npm run build:icons
npm run build
```

Pixel smooth originals are in `.backup/svg-smooth/`; brand sources are 24×24
SVGs in `assets/brands-src/svg/`, with generated 32×32 outputs in
`assets/brands/svg/`. The converter is idempotent and fails if any pixel icon
is blank or missing its source. Brand logos are pixelated on a 32×32 grid.

For crisp pixel icons, use sizes that are multiples of the native grid: 16/32/48…
for 16×16 icons, and 32/64/96/128… for the 32×32 brand logos. A 24px size is
1.5× for 16×16 icons and can make pixel edges uneven.

## License

- Pixel icons: [Heroicons](https://github.com/tailwindlabs/heroicons) — MIT licensed.
- Brand marks: [Simple Icons](https://simpleicons.org/) — CC0-1.0; [Devicons](https://devicons.io/) — MIT.
  Brand names and logos remain trademarks of their respective owners.
- Wrapper code and build pipeline: MIT.