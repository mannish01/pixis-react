import type { IconEntry } from "@/lib/icon-code";
import { CheckIcon, CopyIcon, DownloadIcon } from "./icons";
import { Reveal } from "./interaction";

function Glyph({
  icon,
  className = "",
}: {
  icon: IconEntry | null;
  className?: string;
}) {
  if (!icon) return null;
  return (
    <span
      className={`icon-svg ${className}`}
      dangerouslySetInnerHTML={{ __html: icon.svg }}
    />
  );
}

export function Features({
  pixelIcon,
  brandIcon,
}: {
  pixelIcon: IconEntry | null;
  brandIcon: IconEntry | null;
}) {
  const marks = [
    { label: "Pixel mark", detail: "16 × 16", icon: pixelIcon },
    { label: "Brand mark", detail: "32 × 32", icon: brandIcon ?? pixelIcon },
  ];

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
                Small icons. <span className="text-muted">Lots of care.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The details are deliberate: real rects, consistent grids, and a
              package that keeps its shape at every size.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="glass-panel relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-xl lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  One icon, every size
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  Pixel marks and brand marks are built from integer rects, so
                  scaling stays crisp.
                </p>
              </div>
              <span className="rounded-full border border-border px-2 py-1 font-mono text-[10px] text-dim">
                16 → 32
              </span>
            </div>

            <div className="mt-8 flex items-end gap-5">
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
                <div className="h-28 w-28 animate-pulse rounded-xl border border-border bg-surface-2" />
              )}
            </div>

            <div className="relative mt-6 border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
                <span>Same grid, no anti-aliasing.</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-pink">
                  Hard-edged rects
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="glass-panel flex flex-col rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-xl lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Package
              </p>
              <span className="rounded-full bg-pink-soft px-2 py-0.5 font-mono text-[10px] text-pink">
                MIT
              </span>
            </div>

            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                Zero runtime dependencies
              </li>
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                Tree-shakeable ESM + CommonJS
              </li>
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                React 18+ peer dependency
              </li>
              <li className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
                TypeScript declarations included
              </li>
            </ul>

            <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
              <p className="font-display text-2xl leading-none text-foreground">
                MIT licensed
              </p>
              <span className="grid size-8 place-items-center rounded-lg border border-border bg-black/30 text-pink">
                <CheckIcon className="size-4" />
              </span>
            </div>
          </Reveal>

          <Reveal className="rounded-2xl border border-border bg-surface/30 p-5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              Two mark systems
            </p>
            <div className="mt-4 space-y-3">
              {marks.map((mark) => (
                <div
                  key={mark.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-black/20 p-3"
                >
                  <span className="grid size-12 place-items-center rounded-lg border border-border bg-surface text-pink">
                    <Glyph icon={mark.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground">
                      {mark.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] text-dim">
                      {mark.detail}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-2xl border border-border bg-surface/30 p-5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              One lookup
            </p>
            <div className="mt-4 rounded-lg border border-border bg-black/30 p-3 font-mono text-[10px] leading-relaxed text-muted">
              <p>
                <span className="text-pink">import</span> {"{"}
                <span className="text-foreground"> Icon</span> {"}"}{" "}
                <span className="text-pink">from</span>{" "}
                <span className="text-foreground">
                  “@mannish01/pixis-react”
                </span>
              </p>
              <p className="mt-2 text-foreground">
                &lt;Icon name=”arrow-down” size={32} /&gt;
              </p>
            </div>
          </Reveal>

          <Reveal className="rounded-2xl border border-border bg-surface/30 p-5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              Copy + download
            </p>
            <div className="mt-4 flex gap-2">
              <span className="grid size-9 place-items-center rounded-lg border border-border bg-black/20 text-pink">
                <CopyIcon className="size-4" />
              </span>
              <span className="grid size-9 place-items-center rounded-lg border border-border bg-black/20 text-pink">
                <DownloadIcon className="size-4" />
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              SVG, a React component, or a single lookup — all from the preview.
            </p>
          </Reveal>

          <Reveal className="rounded-2xl border border-border bg-surface/30 p-5 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              React 18+ · MIT
            </p>
            <ul className="mt-4 space-y-2 text-xs text-muted">
              <li>ESM + CJS builds</li>
              <li>Tree-shakeable exports</li>
              <li>No runtime dependencies</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}