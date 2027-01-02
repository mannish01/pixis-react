import { ArrowUpRightIcon, LogoMark } from "./icons";
import { BookOpen, GitHub, Npm, ShieldCheck } from "./pixis-icons";
import { PwaInstall } from "./pwa-install";

import { internalPath } from "@/lib/base-path";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <LogoMark />
              <span className="font-mono text-[13px] font-medium tracking-[-0.02em] text-foreground">
                pixis
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Pixel-art icons for React plus pixelated brand-logo marks, all
              monochrome and ready to drop into an app.
            </p>
            <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-dim">
              Brand logos are trademarks of their respective owners and are used
              for identification. See the license for details.
            </p>
            <PwaInstall />
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
              Library
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a href={internalPath("/docs")} className="transition-colors hover:text-foreground">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#icons" className="transition-colors hover:text-foreground">
                  Browse icons
                </a>
              </li>
              <li>
                <a href="#spec" className="transition-colors hover:text-foreground">
                  Specification
                </a>
              </li>
              <li>
                <a href="#install" className="transition-colors hover:text-foreground">
                  Install
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mannish01/pixis-react/issues/new?labels=icon+request"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  Request an icon
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
              Package
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <span className="grid size-8 shrink-0 place-items-center">
                  <Npm className="size-8" />
                </span>
                <span className="font-mono text-[12px] text-foreground">
                  npm install @mannish01/pixis-react
                </span>
              </li>
              <li>
                <a
                  href="https://github.com/mannish01/pixis-react"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <span className="grid size-8 shrink-0 place-items-center">
                    <GitHub className="size-8" />
                  </span>
                  GitHub
                  <ArrowUpRightIcon className="size-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@mannish01/pixis-react"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <span className="grid size-8 shrink-0 place-items-center">
                    <Npm className="size-8" />
                  </span>
                  npm
                  <ArrowUpRightIcon className="size-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mannish01/pixis-react/blob/main/LICENSE"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <span className="grid size-8 shrink-0 place-items-center">
                    <ShieldCheck className="size-4" />
                  </span>
                  License (MIT)
                  <ArrowUpRightIcon className="size-3 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/tailwindlabs/heroicons"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <span className="grid size-8 shrink-0 place-items-center">
                    <BookOpen className="size-4" />
                  </span>
                  Built on Heroicons
                  <ArrowUpRightIcon className="size-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-[11px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} @mannish01/pixis-react</p>
          <p>Designed for the pixel.</p>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}