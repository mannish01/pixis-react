import { BookIcon } from "@/components/icons";
import { DOC_LAST_UPDATED, DOC_VERSION } from "@/lib/docs";

const quickLinks = [
  { href: "#installation", label: "Install" },
  { href: "#quick-start", label: "Quick start" },
  { href: "#api-reference", label: "API" },
  { href: "#pixel-art", label: "Pixel rules" },
  { href: "#color-brand", label: "Color & brands" },
  { href: "#build", label: "Build" },
];

export function DocsIntro() {
  return (
    <section className="glass-panel backdrop-blur-xl relative overflow-hidden rounded-2xl border border-border bg-surface/40 px-5 py-8 sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute -top-24 right-[-10%] size-72 rounded-full bg-pink/10 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
            Documentation · {DOC_VERSION}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Build with pixel-perfect icons.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Everything you need to install @mannish01/pixis-react, use the 935 icons, understand
            the 16×16 and 32×32 grids, recolor marks, and regenerate the package.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-dim">
            <span className="rounded-md border border-border bg-surface-2 px-2 py-1">
              935 icons
            </span>
            <span className="rounded-md border border-border bg-surface-2 px-2 py-1">
              397 monochrome brand marks + 222 brand-color variants
            </span>
            <span className="rounded-md border border-border bg-surface-2 px-2 py-1">
              0 runtime deps
            </span>
            <span className="rounded-md border border-border bg-surface-2 px-2 py-1">
              MIT
            </span>
            <span className="rounded-md border border-border bg-surface-2 px-2 py-1">
              Updated {DOC_LAST_UPDATED}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-black/40 p-4">
          <div className="flex items-center gap-2">
            <BookIcon className="size-4 text-pink" />
            <p className="font-mono text-[11px] text-muted">docs/index</p>
            <span className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
              React
            </span>
          </div>
          <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-300">
            {`import { Home } from "@mannish01/pixis-react";

<Home size={32} />`}
          </pre>
          <div className="mt-3 flex flex-wrap gap-2">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md border border-border px-2 py-1 text-[11px] text-muted transition-colors hover:border-pink/40 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}