const fs = require("fs");
const path = require("path");

const iconsDir = path.join(__dirname, "..", "src", "icons");
const svgDir = path.join(__dirname, "..", "assets", "svg");
const brandsDir = path.join(__dirname, "..", "assets", "brands", "svg");
const outFile = path.join(__dirname, "icons-manifest.json");

function pascalCase(str) {
  return str
    .split(/[_\-\s\.]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

const files = fs
  .readdirSync(iconsDir)
  .filter((f) => f.endsWith(".tsx") && f !== "index.ts")
  .sort();

const svgByPascal = new Map(
  [svgDir, brandsDir]
    .filter((dir) => fs.existsSync(dir))
    .flatMap((dir) =>
      fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".svg"))
        .map((f) => [pascalCase(path.basename(f, ".svg")), path.join(dir, f)]),
    ),
);

const icons = files.map((f) => {
  const name = f.replace(".tsx", "");
  const svgFile = svgByPascal.get(name);
  let svg = "";

  if (svgFile) {
    svg = fs.readFileSync(svgFile, "utf8");
  } else {
    console.warn(`⚠ no SVG source found for ${name}`);
  }

  const is32 = /viewBox=["']0 0 32 32["']/.test(svg);
  const is24 = /viewBox=["']0 0 24 24["']/.test(svg);

  return {
    name,
    svg,
    size: is32 ? 32 : is24 ? 24 : 16,
    kind: is32 && name.endsWith("Color") ? "brand-color" : is32 ? "brand" : is24 ? "brand" : "pixel",
  };
});

const missing = icons.filter((icon) => !icon.svg.trim());
if (missing.length > 0) {
  console.error(`✗ Missing SVG source for ${missing.length} icon(s):`);
  for (const icon of missing) console.error(`  - ${icon.name}`);
  process.exit(1);
}

const problems = [];
for (const icon of icons) {
  const isBrand = icon.kind === "brand" || icon.kind === "brand-color";
  const isColor = icon.kind === "brand-color";
  const expectedViewBox = isBrand ? "0 0 32 32" : "0 0 16 16";
  const expectedSize = isBrand ? 32 : 16;
  const inner = icon.svg
    .replace(/<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .trim();
  const nonRect = /<(?:path|circle|ellipse|polygon|polyline|line)\b/.test(inner);

  if (icon.size !== expectedSize) {
    problems.push(`${icon.name}: expected ${expectedSize}px, got ${icon.size}`);
  }
  if (!icon.svg.includes(`viewBox="${expectedViewBox}"`)) {
    problems.push(`${icon.name}: expected viewBox ${expectedViewBox}`);
  }
  if (!icon.svg.includes('shape-rendering="crispEdges"')) {
    problems.push(`${icon.name}: missing shape-rendering="crispEdges"`);
  }
  const hasColor = icon.svg.includes("fill=\"currentColor\"") || icon.svg.includes('fill="#');
  if (!hasColor) {
    problems.push(`${icon.name}: missing fill="currentColor" or a color value`);
  }
  if (!/<rect\b/.test(inner)) {
    problems.push(`${icon.name}: no pixel rect elements`);
  }
  if (nonRect) {
    problems.push(`${icon.name}: contains non-pixel elements`);
  }
}

if (problems.length > 0) {
  console.error(`✗ Pixel/brand validation failed (${problems.length}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

fs.writeFileSync(outFile, JSON.stringify(icons, null, 2));
console.log(`✓ Generated manifest with ${icons.length} icons: ${outFile}`);
