import { ArrowUpRightIcon } from "./icons";
import { ReactLogo } from "./react-logo";
import { PwaInstall } from "./pwa-install";

import { internalPath } from "@/lib/base-path";

export function DocsFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href={internalPath("/")} className="flex items-center gap-2.5">
              <ReactLogo />
              <span className="font-mono text-[13px] font-medium tracking-[-0.02em] text-foreground">
                pixis
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Documentation for the 493-icon pixel-art and brand-mark package.
              Built for the pixel.
            </p>
            <PwaInstall />
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
              Start here
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a href={internalPath("/")} className="transition-colors hover:text-foreground">
                  Overview
                </a>
              </li>
              <li>
                <a href="#installation" className="transition-colors hover:text-foreground">
                  Installation
                </a>
              </li>
              <li>
                <a href="#quick-start" className="transition-colors hover:text-foreground">
                  Quick start
                </a>
              </li>
              <li>
                <a href="#api-reference" className="transition-colors hover:text-foreground">
                  API reference
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
              Package
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li className="font-mono text-[12px] text-foreground">
                npm install @mannish01/pixis-react
              </li>
              <li>
                <a
                  href="https://github.com/tailwindlabs/heroicons"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                >
                  Heroicons
                  <ArrowUpRightIcon className="size-3" />
                </a>
              </li>
              <li className="text-[11px] text-dim">MIT licensed</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-[11px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 @mannish01/pixis-react</p>
          <p>Documentation</p>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}