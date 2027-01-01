# @mannish01/pixis-react

Pixel-art icons and pixelated brand marks for React, with a Next.js showcase.

## Structure

- `icons/` — the publishable npm package `@mannish01/pixis-react`: 935 icons
  (316 pixel marks at 16×16 + 397 monochrome brand marks + 222 brand-color
  variants, all at 32×32), source, build scripts, and generated manifest.
- `website/` — the Next.js demo site with search, preview modal, copy/download,
  and `/docs`. Live at <https://mannish01.github.io/pixis-react/>, deployed by
  `.github/workflows/deploy-pages.yml` as a static export.

## Local development

```bash
# package
cd icons
npm install
npm run build

# website
cd ../website
npm install
npm run dev
```

The site reads `public/icons-manifest.json`; rebuild it from `icons/` when the
icon sources change.

## npm status

`@mannish01/pixis-react@0.6.0` is the current source version. A clean
install exposes 935 icon exports; `GitHub` is 32×32 crisp and `academic-cap` is
16×16 crisp.

To publish a future version from `icons/`:

```bash
cd icons
npm login
npm publish --access public
```

Scoped packages are private by default, so `--access public` is required. If the
account uses 2FA, use `npm publish --access public --otp=<code>`.

## License

MIT for the code and generated icons. Heroicons sources are MIT; Simple Icons
source data is CC0-1.0; Devicons source data is MIT. Brand names and logos
remain trademarks of their respective owners.