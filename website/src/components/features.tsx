import type { IconEntry } from "@/lib/icon-code";
import { CheckIcon } from "./icons";
import { Reveal } from "./interaction";

const details = [
  {
    icon: null,
    title: "Grid before color",
    body: "Pixel marks and brand marks are built from integer rects, so scaling stays crisp.",
  },
  {
    icon: null,
    title: "One lookup, two names",
    body: "Use the direct export for the shortest path or `<Icon name=\"git-hub\" />` for a single tree-shakable import.",
  },
  {
    icon: null,
    title: "No runtime deps",
    body: "React 18+ as a peer dependency; the package itself ships with zero runtime dependencies.",
  },
];

export function Features({ pixelIcon }: { pixelIcon: IconEntry | null }) {
  return (
    <section
      id="spec"
      className="scroll-mt-24 border-t border-border bg-surface/20 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
                Specification
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Built at the pixel level.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The details are deliberate: real rects, consistent grids, and a
              package that keeps its shape at every size.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Reveal className="glass-panel relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-xl lg:col-span-7">
            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  One icon, every size
                </p>
                <div className="mt-6 flex items-end gap-5">
                  {pixelIcon ? (
                    [32, 64, 128].map((size) => (
                      <span
                        key={size}
                        className="icon-svg text-pink"
                        style={{ width: `${size}px`, height: `${size}px` }}
                        dangerouslySetInnerHTML={{ __html: pixelIcon.svg }}
                      />
                    ))
                  ) : (
                    <div className="h-28 w-28 rounded-xl border border-border bg-black/30" />
                  )}
                </div>
              </div>
              <p className="text-right text-[11px] leading-relaxed text-dim">
                Hard-edged
                <br />
                rects
              </p>
            </div>
            <div className="relative mt-6 border-t border-border pt-4 text-[11px] text-muted">
              Same grid, no anti-aliasing.
            </div>
          </Reveal>

          <Reveal
            delay={80}
            className="glass-panel flex flex-col rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-xl lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Package
              </p>
              <span className="rounded-full bg-pink-soft px-2 py-0.5 font-mono text-[10px] text-pink">
                MIT
              </span>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                Hard-edged pixel grids
              </li>
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                Tree-shakeable ESM + CommonJS
              </li>
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                Zero runtime dependencies
              </li>
            </ul>

            <div className="mt-auto pt-5">
              <p className="font-display text-2xl leading-none text-foreground">
                MIT licensed
              </p>
              <p className="mt-2 text-xs text-muted">
                React 18+ peer dependency. Types and declarations included.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
            {details.map((detail, index) => (
              <Reveal
                key={detail.title}
                delay={120 + index * 60}
                className="group rounded-2xl border border-border bg-surface/30 p-4 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center justify-between">
                  <span className="size-1.5 rounded-full bg-pink" />
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {detail.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {detail.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}