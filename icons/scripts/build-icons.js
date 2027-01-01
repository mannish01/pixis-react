const fs = require("fs");
const path = require("path");

const SVG_DIR = path.join(__dirname, "..", "assets", "svg");
const BRANDS_DIR = path.join(__dirname, "..", "assets", "brands", "svg");
const OUT_DIR = path.join(__dirname, "..", "src", "icons");
const DEFAULT_SIZE = 16;

function pascalCase(str) {
  return str
    .split(/[_\-\s\.]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

function toKebab(str) {
  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/([a-z])([0-9])/g, "$1-$2")
    .replace(/([0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

function extractAttr(svg, name) {
  const m = svg.match(new RegExp(`\\s${name}=["']([^"']+)["']`));
  return m ? m[1] : null;
}

function cleanTagAttrs(attrs) {
  return attrs
    .replace(/\sxmlns=["'][^"']*["']/gi, "")
    .replace(/\sfill=["'][^"']*["']/gi, "")
    .replace(/\sstroke=["'][^"']*["']/gi, "")
    .replace(/\swidth=["'][^"']*["']/gi, "")
    .replace(/\sheight=["'][^"']*["']/gi, "")
    .replace(/\sviewBox=["'][^"']*["']/gi, "")
    .trim();
}

function svgToComponent(filePath) {
  const base = path.basename(filePath, ".svg");
  const name = pascalCase(base);
  const isColor = /Color$/.test(base);
  let svg = fs.readFileSync(filePath, "utf8");

  // Strip XML declaration
  svg = svg.replace(/<\?xml[^>]*\?>\s*/, "");

  const viewBox = extractAttr(svg, "viewBox") || `0 0 ${DEFAULT_SIZE} ${DEFAULT_SIZE}`;
  const isPixel = viewBox === "0 0 16 16" || viewBox === "0 0 32 32";
  const defaultSize = viewBox === "0 0 32 32" ? 32 : isPixel ? DEFAULT_SIZE : 24;

  // Rebuild root <svg> tag with pixel styling (cleanTagAttrs strips root width/height)
  svg = svg.replace(/<svg([^>]*)>/, (match, attrs) => {
    const clean = cleanTagAttrs(attrs);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none"${isPixel ? ' shapeRendering="crispEdges"' : ""}${clean ? " " + clean : ""}>`;
  });

  // Extract inner content
  const inner = svg
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .trim();

  // Pixel-ify inner elements: force currentColor fill for monochrome marks,
  // but preserve the native palette for color variants.
  const processedInner = isColor
    ? inner
        .replace(/\sstroke=["'][^"']*["']/gi, "")
        .replace(/\sfill-rule=["'][^"']*["']/gi, "")
        .replace(/\sclip-rule=["'][^"']*["']/gi, "")
    : inner
        .replace(/\sfill=["'][^"']*["']/gi, ' fill="currentColor"')
        .replace(/\sstroke=["'][^"']*["']/gi, "")
        .replace(/\sfill-rule=["'][^"']*["']/gi, "")
        .replace(/\sclip-rule=["'][^"']*["']/gi, "");

  const component = `import { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ${name} = ({ size = ${defaultSize}, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="${viewBox}"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    ${isPixel ? 'shapeRendering="crispEdges"' : ""}
    {...props}
  >
    ${processedInner}
  </svg>
);

${name}.displayName = "${name}";
`;

  return { name, component };
}

function main() {
  if (!fs.existsSync(SVG_DIR)) {
    console.error(`❌ Source folder not found: ${SVG_DIR}`);
    console.error("   Add your source SVGs to assets/svg/ and re-run.");
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const sources = [
    ...fs
      .readdirSync(SVG_DIR)
      .filter((f) => f.toLowerCase().endsWith(".svg"))
      .map((f) => path.join(SVG_DIR, f)),
    ...(fs.existsSync(BRANDS_DIR)
      ? fs
          .readdirSync(BRANDS_DIR)
          .filter((f) => f.toLowerCase().endsWith(".svg"))
          .map((f) => path.join(BRANDS_DIR, f))
      : []),
  ];
  const icons = [];

  for (const filePath of sources) {
    try {
      const { name, component } = svgToComponent(filePath);
      fs.writeFileSync(path.join(OUT_DIR, `${name}.tsx`), component);
      icons.push(name);
      console.log(`✓ ${name}`);
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  // Barrel export
  const barrel = icons.map((n) => `export { ${n} } from "./${n}";`).join("\n") + "\n";
  fs.writeFileSync(path.join(OUT_DIR, "index.ts"), barrel);

  // Type union (public names are kebab-case, e.g. "arrow-down")
  const kebabEntries = icons.map((name) => [name, toKebab(name)]);
  const kebabMap = Object.fromEntries(kebabEntries);
  const kebabNames = kebabEntries.map(([, kebab]) => kebab);
  const types = `export type IconName = ${kebabNames.map((n) => `'${n}'`).join(" | ")};
export type IconComponentName = ${icons.map((n) => `'${n}'`).join(" | ")};
`;
  fs.writeFileSync(path.join(__dirname, "..", "src", "types.ts"), types);
  fs.writeFileSync(
    path.join(__dirname, "..", "src", "kebabNames.ts"),
    `export const iconKebabNames = ${JSON.stringify(kebabMap, null, 2)} as const;\n`
  );

  console.log(`\n🎉 Generated ${icons.length} icons in ${OUT_DIR}`);
}

main();
