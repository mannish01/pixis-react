import type { ReactNode } from "react";
import { CodeBlock } from "./code-block";
import { DOC_SECTIONS } from "@/lib/docs";

function Callout({
  tone = "note",
  title,
  children,
}: {
  tone?: "note" | "tip" | "warning";
  title: string;
  children: ReactNode;
}) {
  const styles =
    tone === "warning"
      ? "border-white/20 bg-white/5"
      : tone === "tip"
        ? "border-white/25 bg-white/10"
        : "border-white/10 bg-white/[0.02]";

  return (
    <div className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${styles}`}>
      <p className="font-medium text-foreground">{title}</p>
      <div className="mt-1 text-muted">{children}</div>
    </div>
  );
}

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead className="bg-surface/60">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="border-b border-border px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-dim"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={`${row[0] ?? index}-${index}`}
              className={index % 2 === 0 ? "bg-black/10" : undefined}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${cell}-${cellIndex}`}
                  className="border-b border-border/70 px-3 py-2.5 align-top text-muted last:border-0"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-8 font-display text-xl font-medium tracking-tight text-foreground">
      {children}
    </h3>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-muted">{children}</p>;
}

function Ul({ children }: { children: ReactNode }) {
  return (
    <ul className="space-y-2 text-sm text-muted">
      {children}
    </ul>
  );
}

function Li({ children }: { children: ReactNode }) {
  return <li className="flex gap-2">{children}</li>;
}

function Dot() {
  return <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pink" />;
}

const CONTENT: Record<string, ReactNode> = {
  introduction: (
    <>
      <P>
        @mannish01/pixis-react is a React icon package built on a strict pixel grid. It ships
        935 icons: 316 Heroicons pixel marks at 16×16, 397 monochrome brand marks
        pixelated at 32×32, and 222 Devicons color variants that preserve native
        palettes. The package is MIT licensed, has zero runtime dependencies, and
        is distributed as ESM, CommonJS, and type declarations.
      </P>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["935", "total icons"],
          ["316", "pixel marks · 16×16"],
          ["397", "monochrome brand marks · 32×32"],
          ["222", "brand-color variants · 32×32"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <p className="font-display text-3xl text-foreground">{value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-wider text-dim">
              {label}
            </p>
          </div>
        ))}
      </div>

      <P>
        The 397 monochrome brand marks break down into 24 editing apps, 206
        developer tools, 145 domains/services, and 22 messaging tools. The 222
        Devicons color variants add native palettes to selected social, messaging,
        and developer-tool marks. The 316 pixel marks cover common UI actions:
        arrows, media, files, charts, devices, communication, and more. Every icon
        is a true pixel mark: hard-edged rectangles, native viewBox, and{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          shapeRendering="crispEdges"
        </code>
        .
      </P>

      <Callout title="The numbers add up">
        935 total = 316 pixel + 397 monochrome brand + 222 brand-color. 397 monochrome
        brand = 24 editing + 206 developer + 145 domains/services + 22 messaging.
        All counts are reflected in the manifest and the package exports.
      </Callout>

      <H3>What you can do</H3>
      <Ul>
        <Li>
          <Dot />
          <span>
            Browse, search, preview, copy, and download icons from the website
            without installing anything.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Import a direct component such as{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              Home
            </code>{" "}
            or use the{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              Icon
            </code>{" "}
            lookup by name.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Resize with the native 16×16 or 32×32 grid, recolor with{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              color
            </code>
            , and inherit{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              currentColor
            </code>{" "}
            from CSS.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Use the pixel marks for interfaces and the 32×32 brand marks for
            product, docs, and tooling surfaces.
          </span>
        </Li>
      </Ul>

      <Callout tone="tip" title="Brand marks are monochrome">
        Brand logos are intentionally single-color pixel marks, not full-color
        official artwork. They can be recolored with the same color prop as any
        other icon.
      </Callout>
    </>
  ),

  installation: (
    <>
      <P>
        Install the package from npm. The package peer-depends on React 18 or
        newer and ships no runtime dependencies of its own.
      </P>

      <CodeBlock
        title="terminal"
        language="bash"
        code={`npm install @mannish01/pixis-react

# or
pnpm add @mannish01/pixis-react
# or
yarn add @mannish01/pixis-react`}
      />

      <P>
        Pin or range the version to match your app. The current release is{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          0.6.0
        </code>
        . A minimal manifest looks like this:
      </P>

      <CodeBlock
        title="package.json"
        language="json"
        code={`{
  "dependencies": {
    "@mannish01/pixis-react": "^0.6.0"
  },
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  }
}`}
      />

      <Callout title="No runtime dependencies">
        React is the only peer dependency. The package does not ship a client
        provider, hook, or CSS file. Icon components are plain SVG components and
        can render on the server or in the browser.
      </Callout>

      <H3>Requirements</H3>
      <Ul>
        <Li>
          <Dot />
          <span>React 18+ (React DOM is required for DOM rendering).</span>
        </Li>
        <Li>
          <Dot />
          <span>
            Any bundler or framework that supports ESM/CJS and TypeScript
            definitions, including Next.js, Vite, Remix, and Node build setups.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            No browser API is required at import time; the components are
            declarative SVG elements.
          </span>
        </Li>
      </Ul>

      <Callout tone="warning" title="Package manager note">
        If your app uses pnpm or yarn, use the matching command. The package
        works with standard npm resolutions; no special registry or postinstall
        step is needed.
      </Callout>
    </>
  ),

  "quick-start": (
    <>
      <P>
        Import a direct component and use it like any SVG. The example below uses
        two pixel icons, sizes them at 32, and tints them with the parent text
        color.
      </P>

      <CodeBlock
        title="app/page.tsx"
        language="tsx"
        code={`import { Home, Settings } from "@mannish01/pixis-react";

export function App() {
  return (
    <div className="flex items-center gap-3 text-pink">
      <Home size={32} />
      <Settings size={32} />
    </div>
  );
}`}
      />

      <P>
        The parent's{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          text-pink
        </code>{" "}
        reaches the icons through{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          currentColor
        </code>
        . You can also pass an explicit color:
      </P>

      <CodeBlock
        title="Color and size"
        language="tsx"
        code={`import { Home } from "@mannish01/pixis-react";

export function BrandMark() {
  return <Home size={48} color="#ffffff" />;
}`}
      />

      <P>
        Direct named imports are the most tree-shakable path. Only the icons you
        import should end up in your bundle. Use the{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          Icon
        </code>{" "}
        wrapper when the icon name is dynamic, but prefer direct imports for
        static UI.
      </P>

      <Callout tone="tip" title="Use native multiples">
        Pixel icons are designed for 16, 32, 48, and other multiples of 16. Brand
        marks are designed for 32, 64, 96, and other multiples of 32. A 24px size
        is not a native multiple and can make pixel edges uneven.
      </Callout>
    </>
  ),

  "icon-component": (
    <>
      <P>
        Every icon is a React component that extends SVG's native props. The
        generated component adds two convenience props:{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          size
        </code>{" "}
        and{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          color
        </code>
        .
      </P>

      <Table
        headers={["Prop", "Type", "Default", "Notes"]}
        rows={[
          ["size", "number | string", "16 for pixel, 32 for brand", "Sets width/height; use native multiples."],
          ["color", "string", "currentColor", "SVG color; CSS color also inherits through currentColor."],
          ["className", "string", "undefined", "Passed to the root svg; useful for layout and hover styles."],
          ["...SVGProps", "SVGProps<SVGSVGElement>", "undefined", "aria-*, title, onClick, data-*, style, and other SVG props are spread."],
        ]}
      />

      <P>
        The root SVG keeps the native viewBox,{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          fill="currentColor"
        </code>
        ,{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          {"color={color}"}
        </code>
        , and{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          shapeRendering="crispEdges"
        </code>
        . Props passed by you override the generated values when they collide.
      </P>

      <CodeBlock
        title="usage.tsx"
        language="tsx"
        code={`import { Home, GitHub } from "@mannish01/pixis-react";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Home size={48} className="shrink-0" />
      <GitHub size={32} color="#ffffff" />
    </div>
  );
}`}
      />

      <H3>Accessibility</H3>
      <P>
        The generated icons do not add a title or ARIA role automatically. Treat
        an icon as decorative when it sits next to a label, and pass{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          aria-hidden="true"
        </code>
        . When the icon itself carries meaning, add a sensible accessible name,
        for example{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          role="img" aria-label="Home"
        </code>
        .
      </P>

      <Callout tone="tip" title="The Icon lookup">
        The{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          Icon
        </code>{" "}
        wrapper accepts a name and forwards all other props to the matching
        component. It returns null for an unknown name; type-safe direct imports
        are better for static code.
      </Callout>
    </>
  ),

  "api-reference": (
    <>
      <P>
        The package exposes 935 named components plus the{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          Icon
        </code>{" "}
        wrapper and the{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          IconName
        </code>{" "}
        type. Direct components are the primary API; the wrapper is a convenience
        for dynamic names.
      </P>

      <Table
        headers={["API", "Type / value", "Description"]}
        rows={[
          ["Named component", "export const Home", "Direct icon; props are IconProps."],
          ["Icon name", "IconName (kebab-case)", "Union of generated kebab names, e.g. arrow-down."],
          ["Icon component", "PascalCase export", "e.g. ArrowDown, GitHub, SignalMessenger."],
          ["<Icon name=... />", "IconInputName", "Looks up a component and returns null when unknown."],
          ["size", "number | string", "Width/height; defaults 16 pixel or 32 brand."],
          ["color", "string", "Defaults to currentColor; pass any CSS color."],
          ["className", "string", "Passed to the root svg."],
          ["SVG props", "SVGProps<SVGSVGElement>", "Spread onto the root svg."],
        ]}
      />

      <H3>IconName versus component name</H3>
      <P>
        The public{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          IconName
        </code>{" "}
        union uses kebab-case names. The generated components use PascalCase. For
        example,{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          arrow-down
        </code>{" "}
        maps to{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          ArrowDown
        </code>
        . The wrapper also accepts the Pascal component name.
      </P>

      <CodeBlock
        title="Icon lookup"
        language="tsx"
        code={`import { Icon } from "@mannish01/pixis-react";

export function Dynamic({ id }: { id: string }) {
  return <Icon name={id} size={32} color="currentColor" />;
}`}
      />

      <Callout tone="warning" title="Invalid names render nothing">
        The wrapper resolves the name at runtime; an unknown value returns null.
        Static imports and the{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          IconName
        </code>{" "}
        union catch typos at compile time. Prefer direct imports when the name is
        known.
      </Callout>

      <H3>Bundle and tree-shaking</H3>
      <P>
        Direct named imports let a bundler keep unused icons out of the client
        chunk. The package ships ESM, CommonJS, and declarations. The{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          Icon
        </code>{" "}
        wrapper builds a lookup registry, so it is best for dynamic or
        rarely-used names rather than the whole app.
      </P>
    </>
  ),

  "icon-names": (
    <>
      <P>
        Component names are PascalCase generated from the SVG filename;{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          IconName
        </code>{" "}
        values are kebab-case. Most names map directly, but a few exports were
        adjusted for valid identifiers or collisions.
      </P>

      <Table
        headers={["Source", "Component", "IconName", "Why"]}
        rows={[
          ["500px", "FiveHundredPx", "five-hundred-px", "Numeric-leading export is not a valid identifier."],
          ["Signal brand", "SignalMessenger", "signal-messenger", "Avoids colliding with the pixel Signal icon."],
          ["Signal pixel", "Signal", "signal", "The generic pixel mark keeps its name."],
          ["GitHub", "GitHub", "git-hub", "PascalCase brand; kebab form includes the hyphen."],
          ["Gitlab", "Gitlab", "gitlab", "Source spelling; the component is Gitlab."],
        ]}
      />

      <P>
        Use the component you see in the manifest or site. The site search
        normalizes hyphens and spaces, so a query like{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          bars2
        </code>{" "}
        finds Bars2 and “git hub” can find GitHub through the normalized name.
      </P>

      <CodeBlock
        title="Imports"
        language="tsx"
        code={`import {
  ArrowDown,
  GitHub,
  FiveHundredPx,
  Home,
  SignalMessenger,
} from "@mannish01/pixis-react";

// kebab lookup for dynamic names
import { Icon } from "@mannish01/pixis-react";

<Icon name="arrow-down" size={32} />`}
      />

      <Callout tone="tip" title="Prefer direct imports">
        Static named imports are the clearest and most tree-shakable. Use the{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          Icon
        </code>{" "}
        wrapper when the icon is chosen at runtime or from user data.
      </Callout>
    </>
  ),

  "pixel-art": (
    <>
      <P>
        Pixel icons are 16×16 grids of hard-edged rectangles. Brand logos are
        32×32 grids. Both use{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          shapeRendering="crispEdges"
        </code>{" "}
        and avoid anti-aliased curves. The pixelation pipeline converts a smooth
        source into a fixed grid, then the build emits one rect per pixel run.
      </P>

      <Table
        headers={["Icon type", "Native grid", "Recommended sizes", "Avoid"]}
        rows={[
          ["Pixel icon", "16×16", "16, 32, 48, 64, …", "24 (1.5×, uneven edges)"],
          ["Brand logo", "32×32", "32, 64, 96, 128, …", "24 or 48 (not native multiples)"],
        ]}
      />

      <P>
        A 24px size is 1.5× for a 16×16 icon and 0.75× for a 32×32 brand. It is
        not a native multiple, so it can break the pixel rhythm. If you need an
        intermediate size, test it and keep the nearest native multiple for
        critical UI.
      </P>

      <H3>Why crisp edges matter</H3>
      <P>
        At 1×, each source pixel maps to one CSS pixel. At 2× or 4×, the pixel
        grid scales cleanly because the icon is a vector of rects with crisp edge
        rendering. Non-integer scales can still render, but the result is no longer
        a guaranteed native-pixel grid; use multiples when you need predictability.
      </P>

      <Callout tone="tip" title="Pixel and brand are both pixel art">
        Brand logos are not anti-aliased vector marks. They were pixelated to
        32×32 so they share the same visual language as the 16×16 UI icons.
      </Callout>

      <H3>Generating pixel art</H3>
      <P>
        The pipeline starts from smooth source SVGs, converts them to a fixed grid,
        and writes components with rectangular pixel runs. It fails if an icon is
        blank or missing its source, so silent blanks do not slip into the
        package. The build and manifest steps are covered in the next section.
      </P>
    </>
  ),

  "color-brand": (
    <>
      <P>
        Every icon is monochrome. Pass a color or let the icon inherit CSS color
        through{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          currentColor
        </code>
        . Brand logos use the same pattern at 32×32.
      </P>

      <CodeBlock
        title="Recoloring"
        language="tsx"
        code={`import { GitHub, Home, Icon } from "@mannish01/pixis-react";

export function Examples() {
  return (
    <div className="flex items-center gap-4 text-pink">
      <Home size={32} />
      <GitHub size={32} color="#ffffff" />
      <GitHub size={32} color="currentColor" />
      <Icon name="git-hub" size={32} color="currentColor" />
    </div>
  );
}`}
      />

      <Table
        headers={["Approach", "Result", "Use when"]}
        rows={[
          ["color=\"#ffffff\"", "Explicit SVG color", "One-off brand or status color."],
          ["color=\"currentColor\"", "Inherits CSS color", "Theming, dark/light, hover states."],
          ["CSS color / text color", "Inherits through currentColor", "Utility classes and design tokens."],
        ["<Icon name=\"git-hub\" />", "Icon registry lookup", "Brand or pixel icons by kebab-case name"],
        ]}
      />

      <Callout tone="tip" title="Pixelated, not full-color">
        All 397 monochrome brand marks are monochrome 32×32 pixel grids with
        crispEdges. They inherit one color through currentColor or an explicit
        color. The 222 brand-color variants preserve their native 32×32 pixel
        palette, so they are intentionally not recolorable as one flat color.
      </Callout>

      <H3>The 397 monochrome brand marks</H3>
      <P>
        The monochrome marks are grouped into 24 editing apps, 206 developer
        tools, 145 domains/services, and 22 messaging tools. They cover creative
        tools, version control, runtimes, frameworks, cloud and infrastructure,
        productivity, commerce, finance, media, social, email, and domains. The
        222 Devicons color variants add native palettes to selected social,
        messaging, and developer-tool marks.
      </P>

      <Table
        headers={["Group", "Count", "Examples"]}
        rows={[
          ["Editing apps", "24", "Adobe Photoshop, Figma, Sketch, Affinity, Canva, Blender"],
          ["Developer tools", "206", "GitHub, Gitlab, Docker, Kubernetes, Node.js, TypeScript"],
          ["Domains/services", "145", "Google, YouTube, Notion, Shopify, Stripe, Vercel"],
          ["Messaging", "22", "Slack, Gitter, Intercom, Microsoft Teams, NATS"],
          ["Brand-color variants", "222", "Devicons native palettes for selected social/dev marks"],
        ]}
      />

      <Callout tone="warning" title="Trademarks remain their own">
        Simple Icons and Devicons source data are permissively licensed, but
        brand names and logos are trademarks of their owners. Pixis is not
        affiliated with or endorsed by any brand. Do not imply official
        endorsement; use marks in a nominative, descriptive way and respect each
        brand's guidelines.
      </Callout>

      <P>
        The package's MIT license covers the code and generated pixel marks. The
        Heroicons pixel sources are MIT; Simple Icons data is CC0-1.0; Devicons
        source data is MIT. See the license section for the full summary.
      </P>
    </>
  ),

  "icon-browser": (
    <>
      <P>
        The website browser is the quick way to inspect all 935 icons. It loads the
        static manifest, searches by normalized name, previews a 160px pixel grid,
        and lets you copy or download the SVG.
      </P>

      <Table
        headers={["Action", "How", "Result"]}
        rows={[
          ["Search", "Type in the search box, press /, or press ⌘K", "Filters the grid; hyphens/spaces are ignored."],
          ["Preview", "Click any icon", "Opens the modal with SVG and component source."],
          ["Copy", "Use Copy in the modal", "Copies the selected code format with confirmation."],
          ["Download", "Use Download in the modal", "Downloads a standalone SVG file."],
          ["Close", "Escape or the close control", "Returns focus to the icon that opened the modal."],
        ]}
      />

      <P>
        The type filters are <strong>All icons</strong>, <strong>Pixel marks</strong>,
        {}
        <strong>Brand marks</strong> (397 monochrome marks), and{}
        {}
        <strong>Colored</strong> (222 Devicons palette variants). The Colored filter
        leaves the 397 monochrome marks out, so the native-palette set is easy to
        inspect on its own.
      </P>

      <P>
        Pixel icons show a 16×16 source and scale to 160px at 10×. Brand logos show
        a 32×32 source and scale to 160px at 5×. The modal labels the native size,
        kind, source, and default size so the grid is never ambiguous.
      </P>

      <Callout title="Manifest">
        The browser reads{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          public/icons-manifest.json
        </code>
        . The current manifest has 935 entries: 316 pixel at 16×16, 397 monochrome
        brand at 32×32, and 222 brand-color variants at 32×32.
      </Callout>

      <P>
        The search normalization strips spaces and hyphens, so{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          bars2
        </code>{" "}
        finds Bars2 and “next js” can find NextJs. The browser keeps the full
        library client-side; there is no search API or pagination.
      </P>
    </>
  ),

  build: (
    <>
      <P>
        The package is generated from source SVGs. Pixel icons come from the 16×16
        Heroicons pipeline; monochrome brand marks come from 24×24 Simple Icons
        sources and Devicons monochrome exports, pixelated to 32×32. Devicons
        color exports are pixelated with a color-aware converter to preserve
        native palettes. The build writes components, types, the manifest, and
        the npm tarball.
      </P>

      <CodeBlock
        title="terminal"
        language="bash"
        code={`# pixel 16×16 icons from smooth sources
python3 scripts/pixelate.py --backup

# pixelate 397 monochrome brand sources to 32×32
python3 scripts/pixelate.py --size 32 \\
  --input assets/brands-src/svg \\
  --output assets/brands/svg

# pixelate Devicons color exports to 32×32, preserving palettes
python3 scripts/pixelate_color.py <source.svg> <output>Color.svg

# generate components and types
npm run build:icons

# generate the manifest
node scripts/generate-manifest.js

# build and pack the package
npm run build
npm pack`}
      />

      <Table
        headers={["Stage", "Path / output", "Count"]}
        rows={[
          ["Pixel sources", ".backup/svg-smooth (smooth originals)", "316 icons"],
          ["Pixel output", "assets/svg (16×16 generated)", "316 icons"],
          ["Monochrome brand sources", "assets/brands-src/svg + Devicons monochrome exports", "397 sources"],
          ["Monochrome brand output", "assets/brands/svg (32×32 generated)", "397 icons"],
          ["Color output", "assets/brands/svg/*Color.svg (32×32 generated)", "222 icons"],
          ["Components", "src/icons", "935 components"],
          ["Manifest", "scripts/icons-manifest.json", "935 entries"],
          ["Package", "dist + mannish01-pixis-react-0.6.0.tgz", "935 exports"],
        ]}
      />

      <H3>Adding an icon</H3>
      <Ul>
        <Li>
          <Dot />
          <span>
            Add a 24×24 (brand) or 16×16 (pixel) source SVG to the relevant
            source folder.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Run the pixelator for that grid, then{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              npm run build:icons
            </code>
            .
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Regenerate the manifest, rebuild the package, and clean stale generated
            components if you renamed a source.
          </span>
        </Li>
        <Li>
          <Dot />
          <span>
            Re-run the clean-install and raster checks; the build should report the
            new total and zero blank icons.
          </span>
        </Li>
      </Ul>

      <Callout tone="warning" title="Clean generated components on renames">
        The build writes components but does not delete old files. If a source is
        renamed or removed, remove stale files from{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          src/icons
        </code>{" "}
        before regenerating, or the manifest/package can contain a component with
        no matching SVG source.
      </Callout>

      <P>
        The website manifest is a copy of{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          scripts/icons-manifest.json
        </code>
        . After regenerating, copy it to{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
          pixis-website/public/icons-manifest.json
        </code>{" "}
        and rebuild the site.
      </P>
    </>
  ),

  faq: (
    <>
      <div className="space-y-3">
        {[
          [
            "Why 16×16 and 32×32 instead of 24?",
            "Those are the native grids used for the pixel marks and brand marks. 24 is 1.5× for a 16×16 icon and 0.75× for a 32×32 brand, so it is not a native multiple and can make pixel edges uneven. Use 16/32/48 for pixel icons and 32/64/96 for brands.",
          ],
          [
            "Can I recolor the icons?",
            "Yes. Pass a color string or rely on currentColor/CSS color. Monochrome marks use one color. The 222 Devicons color variants preserve their native palette and are not a single flat color.",
          ],
          [
            "Are brand logos pixelated?",
            "Yes. All 397 monochrome brand marks are 32×32 pixel grids with crispEdges; the 222 brand-color variants are also 32×32 pixel grids with their native palette. They are not full-color 2D artwork.",
          ],
          [
            "Can I use a brand logo with <Icon>?",
            "Yes. Pass the kebab-case brand name (`git-hub`, `gitlab`, `next-js`) or the PascalCase component name; Icon resolves both.",
          ],
          [
            "Are the brand logos official full-color logos?",
            "No. They are monochrome pixel marks derived from Simple Icons. Use them as identifiers, not as a replacement for official brand artwork, and respect trademark guidelines.",
          ],
          [
            "Does it work with Next.js or SSR?",
            "Yes. The components are declarative SVG components with no browser APIs at import time. Render them on the server or client; use normal CSS for color and layout.",
          ],
          [
            "Is the Icon wrapper tree-shakable?",
            "Direct named imports are the most tree-shakable path. The Icon wrapper builds a lookup registry, so prefer direct imports for static UI and use Icon for dynamic names.",
          ],
          [
            "How do I add an icon?",
            "Add a source SVG, pixelate it to the right grid, run build:icons, regenerate the manifest, rebuild the package, and clean stale generated components if the source was renamed.",
          ],
          [
            "Why is 500px exported as FiveHundredPx?",
            "A numeric-leading JavaScript export name is invalid. FiveHundredPx is a valid identifier that preserves the source name.",
          ],
          [
            "Why is the brand Signal exported as SignalMessenger?",
            "The brand Signal would collide with the pixel Signal icon. The brand keeps the descriptive name SignalMessenger; the generic pixel icon remains Signal.",
          ],
        ].map(([question, answer]) => (
          <details
            key={question}
            className="group rounded-xl border border-border bg-surface/60"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium text-foreground">
              {question}
              <span className="text-dim transition-transform group-open:rotate-180">
                ⌄
              </span>
            </summary>
            <div className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted">
              {answer}
            </div>
          </details>
        ))}
      </div>
    </>
  ),

  license: (
    <>
      <P>
        The @mannish01/pixis-react package and generated components are MIT licensed. The
        Heroicons pixel sources are MIT. Simple Icons source data is CC0-1.0.
        Brand names and logos remain trademarks of their respective owners.
      </P>

      <Table
        headers={["Asset", "License", "Notes"]}
        rows={[
          ["Package code / generated components", "MIT", "Use, modify, and distribute with attribution."],
          ["Heroicons pixel sources", "MIT", "Pixelated from Heroicons."],
          ["Simple Icons source data", "CC0-1.0", "Public domain dedication; brand marks still trademarked."],
          ["Brand names and logos", "Trademarks of owners", "No endorsement or affiliation implied."],
        ]}
      />

      <Callout title="Attribution">
        If you redistribute the package or generated marks, keep the existing
        license notices and be clear that brand marks are used descriptively.
        Simple Icons and Heroicons are independent projects; check their
        repositories for upstream notices.
      </Callout>

      <P>
        This summary is for convenience and is not legal advice. If you use brand
        marks in a commercial product, review the relevant brand guidelines and
        your own legal requirements.
      </P>
    </>
  ),
};

export function DocsContent() {
  return (
    <div className="space-y-16 lg:space-y-20">
      {DOC_SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          data-doc-section
          data-search={section.search}
          className="scroll-mt-28 border-t border-border pt-12 first:mt-0 first:border-0 first:pt-0"
        >
          <div className="flex flex-col gap-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
              {section.kicker}
            </p>
            <h2 className="max-w-3xl font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {section.title}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-muted">
              {section.description}
            </p>
          </div>

          <div className="mt-6 space-y-5">{CONTENT[section.id]}</div>
        </section>
      ))}
    </div>
  );
}