"use client";

import { useEffect, useState } from "react";
import { DOC_GROUPS, DOC_LAST_UPDATED, DOC_SECTIONS, DOC_VERSION } from "@/lib/docs";

import { internalPath } from "@/lib/base-path";

export function DocsSidebar() {
  const [active, setActive] = useState(DOC_SECTIONS[0].id);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActive(DOC_SECTIONS[DOC_SECTIONS.length - 1].id);
        return;
      }

      const marker = window.scrollY + 280;
      let current = DOC_SECTIONS[0].id;

      for (const section of DOC_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <details className="group mb-6 rounded-2xl border border-border bg-white/[0.02] backdrop-blur lg:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-foreground">
          <span className="grid size-5 place-items-center rounded border border-border font-mono text-[10px] text-dim">
            ☰
          </span>
          Contents
          <span className="ml-auto font-mono text-[10px] text-dim">
            {DOC_SECTIONS.length}
          </span>
        </summary>
        <div className="grid gap-4 border-t border-border px-4 py-4 sm:grid-cols-2">
          {DOC_GROUPS.map((group) => (
            <div key={group}>
              <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                {group}
              </p>
              <ul className="mt-2 space-y-1">
                {DOC_SECTIONS.filter((section) => section.group === group).map(
                  (section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block rounded-md px-2 py-1.5 text-xs text-muted transition-colors hover:text-foreground"
                      >
                        {section.title}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </details>

      <aside className="sticky top-24 hidden self-start lg:block">
        <div className="glass-panel backdrop-blur-xl rounded-2xl border border-border bg-surface/60 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                Documentation
              </p>
              <p className="mt-1 font-display text-lg text-foreground">
                @mannish01/pixis-react
              </p>
            </div>
            <span className="rounded-md border border-border px-1.5 py-1 font-mono text-[10px] text-dim">
              {DOC_VERSION}
            </span>
          </div>

          <div className="mt-5 max-h-[80vh] space-y-5 overflow-y-auto pr-1">
            {DOC_GROUPS.map((group) => (
              <div key={group}>
                <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                  {group}
                </p>
                <nav aria-label={group} className="mt-2 space-y-0.5">
                  {DOC_SECTIONS.filter((section) => section.group === group).map(
                    (section) => {
                      const isActive = active === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors ${
                            isActive
                              ? "bg-white/10 text-white"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          <span
                            className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                              isActive ? "bg-white" : "bg-transparent"
                            }`}
                          />
                          <span>{section.title}</span>
                        </a>
                      );
                    },
                  )}
                </nav>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-border pt-4">
            <a
              href={internalPath("/")}
              className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-muted transition-colors hover:text-foreground"
            >
              Back to overview
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-2 px-2 text-[10px] leading-relaxed text-dim">
              935 icons · 397 monochrome + 222 brand-color · 0 runtime deps
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 px-2 text-[10px] text-dim">
              <span>Last updated {DOC_LAST_UPDATED}</span>
              <a
                href="https://github.com/mannish01/pixis-react/releases"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Changelog
              </a>
              <a
                href="https://github.com/mannish01/pixis-react/issues/new?labels=icon+request"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                Request an icon
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}