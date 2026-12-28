"use client";

import { useEffect, useRef } from "react";
import type { IconEntry } from "@/lib/icon-code";
import {
  ArrowRightIcon,
  BookIcon,
  ChevronDownIcon,
  TerminalIcon,
} from "./icons";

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
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-pink/10 blur-3xl" />
        <div className="pixel-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      </div>

      <div
        data-hero-grid
        className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pt-24 lg:pb-20"
      >
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted">
            <span className="pulse-dot size-1.5 rounded-full bg-pink" />
            Pixel-art + brand marks · MIT
            <span className="hidden border-l border-border pl-2 text-dim sm:inline">
              v0.5.0
            </span>
          </div>

          <h1 className="animate-hero mt-5 font-serif text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.9] tracking-[-0.03em] text-foreground">
            Pixel-perfect
            <br />
            icons for <span className="italic text-pink">React.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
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
              href="/docs"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface/60 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-pink/50"
            >
              <BookIcon className="size-4 text-pink" />
              Read docs
            </a>
            <a
              href="#install"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/40 px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <TerminalIcon className="size-4 text-pink" />
              Install package
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {icons.map((icon, index) => {
            const size = sizes[index] ?? 80;
            return (
              <button
                key={icon.name}
                type="button"
                onClick={(event) => onSelect(icon, event.currentTarget)}
                className="glass-panel group flex min-h-[190px] flex-col items-start justify-between rounded-2xl border border-border bg-surface/80 p-4 text-left backdrop-blur-xl transition-colors hover:border-white/30"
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
            import {"{"} Home {"}"} from "@mannish01/pixis-react"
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