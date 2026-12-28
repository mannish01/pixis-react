# @mannish01/pixis-react

Pixel-art icons and pixelated brand marks for React, with a Next.js showcase.

## Structure

- `icons/` — the publishable npm package `@mannish01/pixis-react`: 493 icons (316 pixel
  marks at 16×16 + 177 brand marks at 32×32), source, build scripts, and
  generated manifest.
- `website/` — the Next.js demo site with search, preview modal, copy/download,
  and `/docs`.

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

`@mannish01/pixis-react` is prepared for publication but not yet published. The package
name is available on npm. Publish from `icons/` after logging in with npm and,
if your account requires it, completing 2FA:

```bash
cd icons
npm login
npm publish --access public
```

Scoped packages are private by default, so `--access public` is required.

For a first public release, confirm the tarball with `npm pack --dry-run` and
check that `dist/`, `README.md`, and the package metadata are included. If the
account uses 2FA, use `npm publish --otp=<code>`.

## License

MIT for the code and generated icons. Heroicons sources are MIT; Simple Icons
source data is CC0-1.0. Brand names and logos remain trademarks of their
respective owners.