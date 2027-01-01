export const DOC_GROUPS = [
  "Getting started",
  "Using icons",
  "Guides",
  "More",
] as const;

export const DOC_VERSION = "v0.6.0";
export const DOC_LAST_UPDATED = "December 29, 2026";

export type DocGroup = (typeof DOC_GROUPS)[number];

export type DocSection = {
  id: string;
  title: string;
  kicker: string;
  group: DocGroup;
  description: string;
  search: string;
};

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    kicker: "Overview",
    group: "Getting started",
    description:
      "What @mannish01/pixis-react is, what is inside the 935 icons, and how the pixel and brand marks are built.",
    search:
      "@mannish01/pixis-react 935 icons 316 pixel 397 monochrome 222 brand-color 24 editing 206 developer 145 domains 22 messaging Devicons pixel art MIT React 18+",
  },
  {
    id: "installation",
    title: "Installation",
    kicker: "Get started",
    group: "Getting started",
    description:
      "Install the package with npm, pnpm, or yarn, and check the React and peer-dependency requirements.",
    search: "install npm pnpm yarn @mannish01/pixis-react React 18 peer dependency package.json",
  },
  {
    id: "quick-start",
    title: "Quick start",
    kicker: "First icon",
    group: "Getting started",
    description:
      "A minimal React example with a direct import, sizing, color, and currentColor inheritance.",
    search: "quick start example import Home Settings size color currentColor React component",
  },
  {
    id: "icon-component",
    title: "The Icon component",
    kicker: "Usage",
    group: "Using icons",
    description:
      "The generated component props, default sizes, className, color, and accessibility attributes.",
    search: "Icon component props size color className SVGProps accessibility aria-hidden title default 16 32",
  },
  {
    id: "api-reference",
    title: "API reference",
    kicker: "Reference",
    group: "Using icons",
    description:
      "The Icon wrapper, IconName and IconComponentName unions, runtime lookup, and type-safe imports.",
    search: "API Icon wrapper name IconName IconComponentName kebab Pascal runtime lookup invalid null TypeScript",
  },
  {
    id: "icon-names",
    title: "Icon names and imports",
    kicker: "Naming",
    group: "Using icons",
    description:
      "PascalCase component names, kebab-case IconName values, special exports, and tree-shaking guidance.",
    search: "names imports PascalCase kebab IconName FiveHundredPx SignalMessenger GitHub Gitlab tree-shaking direct import dynamic",
  },
  {
    id: "pixel-art",
    title: "Pixel art rules",
    kicker: "Guides",
    group: "Guides",
    description:
      "Why icons use 16×16 and 32×32 grids, crispEdges, native multiples, and why 24px is not recommended.",
    search: "pixel art 16 32 grid crispEdges anti-aliasing native multiples 24 size brand logos 32×32",
  },
  {
    id: "color-brand",
    title: "Color and brand logos",
    kicker: "Guides",
    group: "Guides",
    description:
      "Recolor pixel icons and brand marks with color or currentColor, and how the 397 monochrome brand marks and 222 brand-color variants are organized.",
    search: "color currentColor recolor brand logos 32×32 pixelated Icon git-hub editing developer domains 397 monochrome 222 brand-color Devicons trademark",
  },
  {
    id: "icon-browser",
    title: "Icon browser",
    kicker: "Guides",
    group: "Guides",
    description:
      "Search, preview, copy, and download every icon, including keyboard shortcuts and modal details.",
    search: "icon browser search preview copy download modal 160px scale shortcut slash command k shortcut empty state",
  },
  {
    id: "build",
    title: "Build and regenerate",
    kicker: "Guides",
    group: "Guides",
    description:
      "Sources, pixelation, manifest generation, package builds, and how to add or regenerate icons.",
    search: "build regenerate pixelate manifest scripts build:icons generate-manifest npm pack source 397 222 935",
  },
  {
    id: "faq",
    title: "FAQ",
    kicker: "Questions",
    group: "More",
    description:
      "Answers about sizes, color, trademarks, SSR, tree-shaking, adding icons, and naming edge cases.",
    search: "FAQ size 24 color trademark SSR Next tree-shaking add icon naming FiveHundredPx SignalMessenger",
  },
  {
    id: "license",
    title: "License and trademarks",
    kicker: "Legal",
    group: "More",
    description:
      "MIT for the package and Heroicons, CC0-1.0 for Simple Icons sources, and trademark ownership.",
    search: "license MIT CC0 Simple Icons Heroicons trademark attribution commercial use endorsement",
  },
];