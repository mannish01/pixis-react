import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const manifestPath = join(root, "public", "icons-manifest.json");
const outputPath = join(root, "public", "initial-icons.json");

const icons = JSON.parse(readFileSync(manifestPath, "utf8"));
const source = [
  "src/app/page.tsx",
  "src/components/hero.tsx",
  "src/components/in-use.tsx",
  "src/components/features.tsx",
  "src/components/icon-marquee.tsx",
]
  .map((file) => readFileSync(join(root, file), "utf8"))
  .join("\n");

const findNames = [
  ...source.matchAll(/find\(["']([^"']+)["']\)/g),
].map((match) => match[1]);
const dataIconNames = [
  ...source.matchAll(/\bicon:\s*["']([^"']+)["']/g),
].map((match) => match[1]);

const featureBlock = source.match(/FEATURE_NAMES\s*=\s*\[(.*?)\]/s)?.[1];
const featureNames = [
  ...(featureBlock?.matchAll(/["']([^"']+)["']/g) ?? []),
].map((match) => match[1]);

const used = new Set([...findNames, ...dataIconNames, ...featureNames]);

const firstBrand = icons.find((icon) => icon.kind === "brand");
const selected = new Set([
  ...icons.slice(0, 24).map((icon) => icon.name),
  ...used,
  ...(firstBrand ? [firstBrand.name] : []),
]);

const initial = icons.filter((icon) => selected.has(icon.name));
writeFileSync(outputPath, `${JSON.stringify(initial)}\n`);

console.log(
  `initial-icons.json: ${initial.length}/${icons.length} icons, ${Buffer.byteLength(JSON.stringify(initial))} bytes`,
);