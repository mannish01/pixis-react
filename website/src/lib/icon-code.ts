export type IconEntry = {
  name: string;
  svg: string;
  size?: number;
  kind?: "pixel" | "brand";
};

export function toPascal(kebab: string) {
  return kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function toKebab(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/([a-z0-9])([0-9])/g, "$1-$2")
    .replace(/([0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

export function viewBoxOf(svg: string) {
  return svg.match(/viewBox=["']([^"']+)["']/)?.[1] ?? "0 0 16 16";
}

export function componentSource(entry: IconEntry) {
  const name = toPascal(entry.name);
  const viewBox = viewBoxOf(entry.svg);
  const size = viewBox.endsWith("32 32") ? 32 : viewBox.endsWith("24 24") ? 24 : 16;
  const inner = entry.svg
    .replace(/<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .trim();

  return `import type { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
}

export const ${name} = ({ size = ${size}, color = "currentColor", ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="${viewBoxOf(entry.svg)}"
    width={size}
    height={size}
    fill="currentColor"
    color={color}
    shapeRendering="crispEdges"
    {...props}
  >
${inner}
  </svg>
);

${name}.displayName = "${name}";
`;
}

export function usageSource(entry: IconEntry, color?: string) {
  const name = toPascal(entry.name);
  const colorAttr = color ? ` color="${color}"` : "";
  return `import { ${name} } from "@mannish01/pixis-react";\n\n<${name} size={32}${colorAttr} />`;
}

export function iconUsageSource(entry: IconEntry, color?: string) {
  const name = toKebab(entry.name);
  const colorAttr = color ? ` color="${color}"` : "";
  return `import { Icon } from "@mannish01/pixis-react";\n\n<Icon name="${name}" size={32}${colorAttr} />`;
}

export function normalizeQuery(value: string) {
  return value.toLowerCase().replace(/[\s-]+/g, "");
}

export function filterIcons(icons: IconEntry[], query: string) {
  const search = normalizeQuery(query.trim());
  if (!search) return icons;

  return icons.filter((icon) => normalizeQuery(icon.name).includes(search));
}