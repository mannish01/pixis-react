"use client";

import { useEffect, useState } from "react";
import { DOC_SECTIONS } from "@/lib/docs";

function normalize(value: string) {
  return value.toLowerCase().replace(/[-_]+/g, " ").trim();
}

export function DocsSearch() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const search = normalize(query);
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-doc-section]"),
    );

    let visible = 0;
    sections.forEach((section) => {
      const haystack = `${section.dataset.search ?? ""} ${section.textContent ?? ""}`.toLowerCase();
      const matches = !search || haystack.includes(search);
      section.hidden = !matches;
      if (matches) visible += 1;
    });

    const empty = document.getElementById("docs-empty");
    if (empty) empty.hidden = visible > 0 || !search;

    const count = document.getElementById("docs-count");
    if (count) {
      count.textContent = `${visible} of ${DOC_SECTIONS.length} sections`;
    }
  }, [query]);

  return (
    <div className="mb-8">
      <div className="relative">
        <label htmlFor="docs-search" className="sr-only">
          Search documentation
        </label>
        <input
          id="docs-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search documentation…"
          autoComplete="off"
          className="h-11 w-full rounded-xl border border-border bg-white/[0.03] pl-10 pr-20 text-sm text-foreground placeholder:text-dim backdrop-blur focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dim"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear documentation search"
            className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="size-3.5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        ) : (
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-dim">
            /
          </kbd>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-dim">
        <span id="docs-count" aria-live="polite">
          {DOC_SECTIONS.length} of {DOC_SECTIONS.length} sections
        </span>
        <span>Try “pixel”, “brand”, or “install”.</span>
      </div>
      <div
        id="docs-empty"
        hidden
        className="mt-4 rounded-xl border border-border bg-surface p-4 text-sm text-muted"
      >
        No sections match that search. Try a broader term like “icons”, “color”, or
        “build”.
      </div>
    </div>
  );
}