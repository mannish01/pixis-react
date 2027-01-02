"use client";

import { useEffect, useRef, useState } from "react";
import {
  componentSource,
  iconUsageSource,
  toKebab,
  usageSource,
  viewBoxOf,
  type IconEntry,
} from "@/lib/icon-code";
import { CloseIcon, DownloadIcon } from "./icons";
import { CopyButton } from "./interaction";

const PRESET_COLORS = [
  "#ffffff",
  "#0a0a0a",
  "#a1a1aa",
  "#f43f5e",
  "#a78bfa",
  "#38bdf8",
  "#4ade80",
  "#facc15",
];

export function IconModal({
  icon,
  onClose,
  onCopy,
  onDownload,
}: {
  icon: IconEntry;
  onClose: () => void;
  onCopy: (text: string, message: string) => Promise<boolean>;
  onDownload: (icon: IconEntry) => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const viewBox = viewBoxOf(icon.svg);
  const viewBoxSize = viewBox.split(/\s+/).pop();
  const iconSize = icon.size ?? (viewBoxSize === "32" ? 32 : viewBoxSize === "24" ? 24 : 16);
  const isBrand = icon.kind === "brand" || iconSize === 32;
  const isColorIcon = icon.kind === "brand-color";
  const [color, setColor] = useState("#ffffff");
  const [previewSize, setPreviewSize] = useState(iconSize);
  const previewSizes = Array.from(
    new Set([16, 24, 32, 48, 64, iconSize]),
  ).sort((left, right) => left - right);
  // Brand-color marks bake in their own palette, so a single color value
  // would not change them and only pollutes the copied code.
  const colorValue = isColorIcon ? undefined : color;
  const usage = usageSource(icon, colorValue);
  const iconUsage = iconUsageSource(icon, colorValue);
  const component = componentSource(icon);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const modal = modalRef.current;
    const focusable = modal
      ? Array.from(
          modal.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.offsetParent !== null)
      : [];

    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const items = modal
        ? Array.from(
            modal.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((element) => element.offsetParent !== null)
        : [];

      if (items.length === 0) {
        event.preventDefault();
        modal?.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="icon-modal-title"
        tabIndex={-1}
        className="glass-panel backdrop-blur-xl modal-panel flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-border bg-surface sm:max-w-4xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 sm:px-5">
          <div>
            <h2
              id="icon-modal-title"
              className="font-display text-lg text-foreground"
            >
              {icon.name}
            </h2>
            <p className="mt-1 text-[11px] text-dim">
              {isBrand ? `${iconSize}×${iconSize} · pixelated brand mark · Simple Icons` : `${iconSize}×${iconSize} · pixel art · MIT`} ·{" "}
              <span className="font-mono text-[10px] text-muted">
                {toKebab(icon.name)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close icon preview"
            className="rounded-lg border border-border bg-surface p-2 text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div className="grid min-w-0 min-h-0 flex-1 overflow-y-auto md:grid-cols-[auto_1fr]">
          <div className="relative flex min-w-0 items-center justify-center border-b border-border bg-black/30 p-6 md:border-b-0 md:border-r">
            <div className="pixel-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="glass-panel backdrop-blur-xl relative grid size-56 place-items-center rounded-xl border border-border bg-surface/60 p-6">
              <span
                className="icon-svg text-pink"
                style={{ color, width: `${previewSize}px`, height: `${previewSize}px` }}
                dangerouslySetInnerHTML={{ __html: icon.svg }}
              />
            </div>
            <span className="absolute bottom-3 left-3 rounded border border-border bg-surface/80 px-2 py-1 font-mono text-[10px] text-dim">
              {previewSize} px ·{" "}
              {(previewSize / iconSize)
                .toFixed(previewSize % iconSize === 0 ? 0 : 1)
                .replace(/\.0$/, "")}
              ×
            </span>
          </div>

          <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
            {isColorIcon ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface/40 p-3">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-pink" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-dim">
                    Native colors
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">
                    This variant ships with its own palette, so the color
                    picker is hidden.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-surface/40 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-wider text-dim">
                    Color
                  </p>
                  <code className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
                    {color}
                  </code>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {PRESET_COLORS.map((swatch) => {
                    const active =
                      swatch.toLowerCase() === color.toLowerCase();
                    return (
                      <button
                        key={swatch}
                        type="button"
                        onClick={() => setColor(swatch)}
                        aria-label={`Set color to ${swatch}`}
                        aria-pressed={active}
                        className={`size-6 rounded-full border transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink ${
                          active
                            ? "border-foreground ring-2 ring-foreground/30"
                            : "border-border/70"
                        }`}
                        style={{ backgroundColor: swatch }}
                      />
                    );
                  })}

                  <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

                  <label className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border px-2 py-1 transition-colors hover:border-border-strong focus-within:ring-2 focus-within:ring-pink/40">
                    <span
                      className="size-3.5 rounded-full border border-white/25"
                      style={{ backgroundColor: color }}
                    />
                    <span className="font-mono text-[11px] text-muted">
                      Custom
                    </span>
                    <input
                      id="icon-color"
                      type="color"
                      value={color}
                      onChange={(event) => setColor(event.target.value)}
                      className="sr-only"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => setColor("#ffffff")}
                    className="ml-auto rounded-md px-2 py-1 text-[11px] text-dim transition-colors hover:text-foreground"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-dim">
                Preview
              </span>
              {previewSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setPreviewSize(size)}
                  aria-pressed={previewSize === size}
                  className={`min-w-8 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                    previewSize === size
                      ? "border-white bg-white text-black"
                      : "border-border bg-surface/40 text-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] uppercase tracking-wider text-dim">
                  Usage
                </p>
                <CopyButton
                  onCopy={onCopy}
                  text={usage}
                  message="Usage code copied"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  Copy usage
                </CopyButton>
              </div>
              <pre className="code-block mt-2 overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                {usage}
              </pre>
            </div>

            <div className="rounded-lg border border-border bg-surface/40 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-wider text-dim">
                  Icon usage
                </p>
                <CopyButton
                  onCopy={onCopy}
                  text={iconUsage}
                  message="Icon usage copied"
                  className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  Copy
                </CopyButton>
              </div>
              <pre className="code-block mt-2 overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                {iconUsage}
              </pre>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <CopyButton
                onCopy={onCopy}
                text={component}
                message="Component code copied"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-pink/50"
              >
                Copy component
              </CopyButton>
              <CopyButton
                onCopy={onCopy}
                text={icon.svg}
                message="SVG copied"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                Copy SVG
              </CopyButton>
              <button
                type="button"
                onClick={() => onDownload(icon)}
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-lg bg-pink px-3 py-2 text-xs font-semibold text-black transition-colors hover:bg-pink-hover"
              >
                <DownloadIcon className="size-3.5" />
                Download SVG
              </button>
            </div>

            <details className="border-t border-border pt-3">
              <summary className="cursor-pointer text-xs font-medium text-muted transition-colors hover:text-foreground">
                View component source
              </summary>
              <pre className="code-block mt-2 max-h-64 overflow-auto p-3 font-mono text-[11px] leading-relaxed text-zinc-400">
                {component}
              </pre>
            </details>

            <p className="text-[11px] leading-relaxed text-dim">
              {isColorIcon
                ? `Brand-color variant at 32×32 with a baked-in palette. The picker is hidden because the native colors can't be changed with a single value. Accepts size and SVG props; defaults to ${iconSize}.`
                : isBrand
                  ? `Pixelated 32×32 brand mark. Recolor with the picker, \`color\`, or CSS \`color\`; it also works as a normal icon via \`<Icon name="${toKebab(icon.name)}" />\`. Accepts size, color, and all SVG props. Defaults to ${iconSize}.`
                  : `Pixelated 16×16 mark. Recolor with the picker, \`color\`, or CSS \`color\`. Accepts size, color, and all SVG props. Defaults to ${iconSize}.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}