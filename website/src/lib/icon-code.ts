export type IconEntry = {
  name: string;
  svg: string;
  size?: number;
  kind?: "pixel" | "brand" | "brand-color";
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

const ICON_ALIASES: Record<string, string[]> = {
  ArrowDownTray: ["download", "save"],
  ArrowUpTray: ["upload"],
  Bell: ["notification", "notifications", "alert"],
  Bookmark: ["save", "collection"],
  Bolt: ["fast", "power", "energy"],
  ChartBar: ["stats", "analytics", "graph", "chart"],
  Check: ["done", "complete", "success"],
  Cog: ["settings", "gear", "preferences", "options"],
  Cog6Tooth: ["settings", "gear", "preferences", "options"],
  Cog8Tooth: ["settings", "gear", "preferences", "options"],
  CommandLine: ["terminal", "console", "cli"],
  CreditCard: ["payment", "billing", "checkout"],
  Fire: ["hot", "burn", "trend"],
  Flag: ["status", "marker"],
  Folder: ["directory", "files"],
  Funnel: ["filter", "filtering"],
  GlobeAlt: ["world", "global", "website"],
  Heart: ["favorite", "favourite", "like"],
  Key: ["password", "auth", "login"],
  Link: ["url", "chain"],
  LockClosed: ["security", "secure", "private"],
  MagnifyingGlass: ["search", "find", "lookup"],
  MapPin: ["location", "place", "marker"],
  MusicalNote: ["music", "audio", "song"],
  Pause: ["pause", "hold"],
  Phone: ["call", "telephone"],
  Play: ["media", "video", "movie"],
  QrCode: ["scan", "barcode", "qr"],
  RocketLaunch: ["launch", "rocket", "ship", "start"],
  Server: ["host", "backend", "database"],
  Share: ["share", "send", "network", "export", "social"],
  ShoppingCart: ["cart", "checkout", "shop"],
  Star: ["favorite", "favourite", "bookmark"],
  Trash: ["delete", "remove", "bin"],
  User: ["account", "profile", "person"],
  Users: ["team", "people", "friends", "group"],
  Wifi: ["network", "internet", "signal"],
};

const fuzzyScore = (haystack: string, needle: string) => {
  let index = 0;
  for (const character of haystack) {
    if (character === needle[index]) index += 1;
    if (index === needle.length) return 4 + needle.length / haystack.length;
  }
  return Number.POSITIVE_INFINITY;
};

export function normalizeQuery(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function filterIcons(icons: IconEntry[], query: string) {
  const search = normalizeQuery(query.trim());
  if (!search) return icons;

  const scored = icons
    .map((icon) => {
      const name = normalizeQuery(icon.name);
      const aliases = (ICON_ALIASES[icon.name] ?? []).map(normalizeQuery);
      const haystack = [name, ...aliases].join("");
      let score = Number.POSITIVE_INFINITY;

      if (haystack.includes(search)) {
        score = name.startsWith(search) ? 0 : name.includes(search) ? 1 : 2;
      } else {
        score = fuzzyScore(haystack, search);
      }

      return { icon, score };
    })
    .filter((entry) => Number.isFinite(entry.score));

  const direct = scored.filter((entry) => entry.score < 4);
  const fuzzy = scored.filter(
    (entry) => entry.score >= 4 && search.length >= 4,
  );
  const matches = direct.length > 0 ? direct : fuzzy;

  return matches
    .sort((left, right) => {
      if (left.score !== right.score) return left.score - right.score;
      return left.icon.name.localeCompare(right.icon.name);
    })
    .map(({ icon }) => icon);
}