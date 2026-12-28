import { ArrowRightIcon, ArrowUpRightIcon, BookIcon } from "./icons";
import { Reveal } from "./interaction";

const topics = [
  "Installation",
  "Quick start",
  "API reference",
  "Icon names",
  "Pixel art rules",
  "Color & brands",
  "Icon browser",
  "Build & regenerate",
  "FAQ",
  "License",
];

import { internalPath } from "@/lib/base-path";

export function DocsTeaser() {
  return (
    <section className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
                Documentation
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Docs that explain the pixels.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                A full guide to installing the package, using direct components or
                the Icon lookup, understanding the pixel grids, recoloring
                marks, and regenerating the build.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {topics.slice(0, 6).map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-border bg-surface/60 px-2 py-1 text-[11px] text-muted"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={internalPath("/docs")}
                  className="group inline-flex items-center gap-2 rounded-xl bg-pink px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-pink-hover"
                >
                  Read the documentation
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={internalPath("/docs#api-reference")}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-pink/50"
                >
                  Jump to API
                  <ArrowUpRightIcon className="size-4 text-pink" />
                </a>
              </div>
            </div>

            <div className="glass-panel backdrop-blur-xl min-w-0 rounded-2xl border border-border bg-surface p-2">
              <div className="min-w-0 rounded-xl bg-black/30">
                <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                  <BookIcon className="size-3.5 text-pink" />
                  <span className="font-mono text-[11px] text-muted">
                    docs/quickstart.md
                  </span>
                  <span className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                    MD
                  </span>
                </div>
                <pre className="max-w-full overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
                  {`## Quick start

npm install @mannish01/pixis-react

import { Home } from "@mannish01/pixis-react";

<Home size={32} />`}
                </pre>
                <div className="flex flex-wrap items-center gap-2 border-t border-border px-3 py-2 text-[11px] text-muted">
                  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                    Guide
                  </span>
                  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                    Copy-paste
                  </span>
                  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                    MIT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}