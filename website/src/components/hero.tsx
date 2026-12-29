"use client";

import { useEffect, useRef } from "react";
import type { IconEntry } from "@/lib/icon-code";
import {
  ArrowRightIcon,
  BookIcon,
  ChevronDownIcon,
  TerminalIcon,
} from "./icons";
import { internalPath } from "@/lib/base-path";
import { GitHubStarButton } from "./github-star";

function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let pixels: Array<{ x: number; y: number; size: number; phase: number; bright: boolean }> = [];
    let frame = 0;
    let disposed = false;

    const buildPixels = () => {
      const cols = Math.max(1, Math.floor(width / 16));
      const rows = Math.max(1, Math.floor(height / 16));
      const count = Math.min(180, cols * rows);
      const next = [];
      for (let index = 0; index < count; index += 1) {
        const x = ((index * 37) % cols) * 16 + 4;
        const y = ((index * 53) % rows) * 16 + 4;
        next.push({
          x,
          y,
          size: index % 7 === 0 ? 2 : 1,
          phase: (index % 17) / 17,
          bright: index % 6 === 0,
        });
      }
      pixels = next;
    };

    const draw = (time: number) => {
      if (disposed) return;
      context.clearRect(0, 0, width, height);
      for (const pixel of pixels) {
        const twinkle = reduced
          ? 0.55
          : 0.22 + 0.28 * (0.5 + 0.5 * Math.sin(time / 900 + pixel.phase * Math.PI * 2));
        const alpha = pixel.bright ? twinkle * 0.9 : twinkle * 0.55;
        context.fillStyle = pixel.bright
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(212, 212, 216, ${alpha * 0.8})`;
        context.fillRect(pixel.x, pixel.y, pixel.size, pixel.size);
      }

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPixels();
      if (reduced) {
        draw(0);
      } else {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}

function HeroShowcase({ icons }: { icons: IconEntry[] }) {
  const items = icons.slice(0, 3);
  const primary = items[0] ?? null;

  return (
    <div className="relative min-w-0">
      <div className="absolute -inset-6 rounded-[2rem] bg-purple-500/10 blur-2xl" />
      <div className="relative rounded-[1.75rem] border border-border bg-surface/80 p-2 shadow-[0_30px_80px_-40px_black] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-border px-2 py-2">
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-border-strong" />
            <span className="size-1.5 rounded-full bg-border-strong" />
            <span className="size-1.5 rounded-full bg-border-strong" />
          </span>
          <span className="ml-1 font-mono text-[10px] text-muted">preview.tsx</span>
          <span className="ml-auto rounded-md border border-border px-1.5 py-0.5 font-mono text-[9px] text-dim">
            React
          </span>
        </div>

        <div className="relative grid place-items-center overflow-hidden rounded-[1.25rem] bg-black/40 px-4 py-8">
          <div className="pixel-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
          <div className="relative flex items-center justify-center gap-5 sm:gap-8">
            {items.length ? (
              items.map((icon, index) => {
                const size = [72, 88, 64][index] ?? 72;
                return (
                  <div key={icon.name} className="flex flex-col items-center gap-2">
                    <span
                      className="icon-svg text-pink drop-shadow-[0_0_24px_rgba(167,139,250,0.18)]"
                      style={{ width: `${size}px`, height: `${size}px` }}
                      dangerouslySetInnerHTML={{ __html: icon.svg }}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-dim">
                      {icon.name}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="h-24 w-24 animate-pulse rounded-xl border border-border bg-surface-2" />
            )}
          </div>
          <div className="absolute left-3 top-3 rounded-md border border-border bg-black/60 px-2 py-1 font-mono text-[9px] text-muted">
            16 × 16
          </div>
          <div className="absolute bottom-3 right-3 rounded-md border border-border bg-black/60 px-2 py-1 font-mono text-[9px] text-muted">
            MIT
          </div>
        </div>

        <div className="border-t border-border p-3">
          <pre className="overflow-x-auto font-mono text-[10px] leading-relaxed text-muted">
            <code>{`import { ${primary?.name ?? "AcademicCap"} } from "@mannish01/pixis-react";\n\n<${primary?.name ?? "AcademicCap"} size={32} />`}</code>
          </pre>
        </div>
      </div>

      <div className="absolute -right-3 -top-5 hidden rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:block">
        AcademicCap
      </div>
      <div className="absolute -bottom-5 -left-3 hidden rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:block">
        currentColor
      </div>
    </div>
  );
}

export function Hero({
  featured,
  onSelect,
}: {
  featured: IconEntry[];
  onSelect: (icon: IconEntry, trigger?: HTMLElement) => void;
}) {
  const icons = featured.slice(0, 4);
  const sizes = [88, 72, 96, 80];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <HeroCanvas />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="pixel-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:pt-32 lg:pb-20">
        <div className="mb-6 flex justify-center">
          <GitHubStarButton />
        </div>

        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="max-w-xl min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted">
              <span className="pulse-dot size-1.5 rounded-full bg-pink" />
              Pixel-art + brand marks · MIT
              <span className="hidden border-l border-border pl-2 text-dim sm:inline">
                v0.5.0
              </span>
            </div>

            <h1 className="animate-hero mt-5 font-display text-[clamp(2.9rem,6.6vw,5.75rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-foreground">
              Pixel-perfect
              <br />
              icons for <span className="text-pink">React.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              <span className="text-foreground">
                Every icon starts as a real pixel grid.
              </span>{" "}
              A complete npm package of pixel-art icons and pixelated brand
              marks. Search, preview, copy, or download any icon — then drop it
              straight into your app.
            </p>

            <div
              className="animate-hero mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "120ms" }}
            >
              <a
                href="#icons"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-pink px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-pink-hover"
              >
                Browse icons
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={internalPath("/docs")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface/60 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-pink/50"
              >
                <BookIcon className="size-4 text-pink" />
                Read docs
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              <span>493 icons</span>
              <span className="size-1 rounded-full bg-pink" />
              <span>React 18+</span>
              <span className="size-1 rounded-full bg-pink" />
              <span>MIT</span>
              <span className="size-1 rounded-full bg-pink" />
              <span>Zero runtime deps</span>
            </div>
          </div>

          <HeroShowcase icons={icons} />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {icons.map((icon, index) => {
            const size = sizes[index] ?? 80;
            return (
              <button
                key={icon.name}
                type="button"
                onClick={(event) => onSelect(icon, event.currentTarget)}
                className="glass-panel group flex min-h-[190px] flex-col items-start justify-between rounded-2xl border border-border bg-surface/80 p-4 text-left backdrop-blur-xl transition-colors hover:border-pink/40"
              >
                <span className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                  <span className="size-1 rounded-full bg-pink" />
                  <span>{icon.kind === "brand" ? "Brand mark" : "Pixel mark"}</span>
                </span>

                <span className="flex w-full flex-1 items-center justify-center py-6">
                  <span
                    className="icon-svg text-pink transition-transform duration-300 group-hover:scale-110"
                    style={{ width: `${size}px`, height: `${size}px` }}
                    dangerouslySetInnerHTML={{ __html: icon.svg }}
                  />
                </span>

                <span className="w-full">
                  <span className="block truncate text-xs font-medium text-foreground">
                    {icon.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-dim">
                    click to inspect
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-dim">
            <span>React 18+</span>
            <span className="size-1 rounded-full bg-pink" />
            <span>MIT</span>
            <span className="size-1 rounded-full bg-pink" />
            <span>ESM · CJS · types</span>
          </div>
          <code className="font-mono text-[11px] text-muted">
            <TerminalIcon className="mr-1 inline size-3 text-pink" />
            {'import { Home } from "@mannish01/pixis-react"'}
          </code>
        </div>

        <div className="mt-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-dim">
          <span className="h-6 w-px bg-gradient-to-b from-pink/60 to-transparent" />
          <span>Scroll to explore</span>
          <ChevronDownIcon className="size-3 animate-bounce" />
        </div>
      </div>
    </section>
  );
}