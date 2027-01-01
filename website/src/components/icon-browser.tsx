"use client";

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent,
} from "react";
import { filterIcons, type IconEntry } from "@/lib/icon-code";
import { CloseIcon, PlusIcon, SearchIcon } from "./icons";

type Filter = "all" | "pixel" | "brand" | "brand-color";

function IconCard({
  icon,
  index,
  active,
  registerRef,
  onFocusIndex,
  onSelect,
}: {
  icon: IconEntry;
  index: number;
  active: boolean;
  registerRef: (element: HTMLButtonElement | null) => void;
  onFocusIndex: (index: number) => void;
  onSelect: (icon: IconEntry, trigger?: HTMLElement) => void;
}) {
  return (
    <button
      ref={registerRef}
      type="button"
      data-spotlight
      tabIndex={active ? 0 : -1}
      onFocus={() => onFocusIndex(index)}
      onClick={(event) => onSelect(icon, event.currentTarget)}
      className="card-spotlight group relative flex flex-col items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-4 text-center transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-2"
    >
      <span className="absolute right-2 top-2 grid size-5 place-items-center rounded border border-transparent text-pink opacity-0 transition group-hover:opacity-100">
        <PlusIcon className="size-3" />
      </span>
      <span
        className="icon-svg h-8 w-8 text-zinc-400 transition-colors group-hover:text-pink"
        dangerouslySetInnerHTML={{ __html: icon.svg }}
      />
      <span className="w-full truncate text-[11px] font-medium text-muted transition-colors group-hover:text-foreground">
        {icon.name}
      </span>
    </button>
  );
}

export function IconBrowser({
  icons,
  loading,
  error,
  onRetry,
  onLoadLibrary,
  onSelect,
}: {
  icons: IconEntry[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  onLoadLibrary: () => void;
  onSelect: (icon: IconEntry, trigger?: HTMLElement) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const deferredQuery = useDeferredValue(query);
  const searchRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(48);

  const filters = [
    { value: "all" as Filter, label: "All icons" },
    { value: "pixel" as Filter, label: "Pixel marks" },
    { value: "brand" as Filter, label: "Brand marks" },
    { value: "brand-color" as Filter, label: "Colored" },
  ];

  const filtered = useMemo(() => {
    const byQuery = filterIcons(icons, deferredQuery);
    if (filter === "all") return byQuery;
    return byQuery.filter((icon) =>
      filter === "brand"
        ? icon.kind === "brand"
        : filter === "brand-color"
          ? icon.kind === "brand-color"
          : icon.kind !== "brand",
    );
  }, [icons, deferredQuery, filter]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextQuery = params.get("q") ?? "";
    const nextFilter = params.get("kind");

    setQuery(nextQuery);
    setFilter(nextFilter === "pixel" || nextFilter === "brand" || nextFilter === "brand-color" ? nextFilter : "all");

    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      setFilter(
        params.get("kind") === "pixel" ||
          params.get("kind") === "brand" ||
          params.get("kind") === "brand-color"
          ? (params.get("kind") as Filter)
          : "all",
      );
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    setVisibleCount(48);
  }, [query, filter]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");

    if (filter !== "all") url.searchParams.set("kind", filter);
    else url.searchParams.delete("kind");

    window.history.replaceState(null, "", url);
  }, [query, filter]);

  const setCardRef = (index: number) => (element: HTMLButtonElement | null) => {
    cardRefs.current[index] = element;
  };

  const focusCard = (index: number) => {
    if (filtered.length === 0) return;
    const next = Math.max(
      0,
      Math.min(visibleCount - 1, filtered.length - 1, index),
    );
    setActiveIndex(next);
    cardRefs.current[next]?.focus();
  };

  const onGridKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (filtered.length === 0) return;

    const columns = Math.max(
      1,
      gridRef.current
        ? getComputedStyle(gridRef.current).gridTemplateColumns.split(" ").length
        : 1,
    );
    const lastVisible = Math.max(
      0,
      Math.min(visibleCount - 1, filtered.length - 1),
    );

    let next = activeIndex;
    if (event.key === "ArrowRight") next = activeIndex + 1;
    else if (event.key === "ArrowLeft") next = activeIndex - 1;
    else if (event.key === "ArrowDown") next = activeIndex + columns;
    else if (event.key === "ArrowUp") next = activeIndex - columns;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = lastVisible;
    else return;

    event.preventDefault();
    focusCard(next);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const card = target.closest<HTMLElement>("[data-spotlight]");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const clear = () => {
    setQuery("");
    setFilter("all");
    searchRef.current?.focus();
  };

  const visible = filtered.slice(0, visibleCount);

  return (
    <section
      id="icons"
      className="scroll-mt-24 border-t border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
              Library
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Browse the library
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              A complete set of pixel-art and brand marks. Filter by type, search
              by name, then click one to preview it, copy its code, or download
              the SVG.
            </p>
          </div>
          <p className="font-mono text-[11px] text-dim" aria-live="polite">
            {loading
              ? "Loading…"
              : error
                ? "Unavailable"
                : "v0.6.0"}
          </p>
        </div>

        <div className="mt-8 lg:sticky lg:top-16 lg:z-20">
          <div className="rounded-2xl border border-border bg-surface/80 p-3 backdrop-blur-xl">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-xl">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-dim" />
                <input
                  ref={searchRef}
                  data-icon-search
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search icons…"
                  aria-label="Search icons"
                  onFocus={() => onLoadLibrary()}
                  className="h-10 w-full rounded-lg border border-border bg-black/30 pl-9 pr-8 text-sm text-foreground placeholder:text-dim backdrop-blur focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={clear}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-dim transition-colors hover:bg-surface-2 hover:text-foreground"
                  >
                    <CloseIcon className="size-3" />
                  </button>
                ) : (
                  <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-surface-2 px-1 py-0.5 font-mono text-[10px] text-dim">
                    /
                  </kbd>
                )}
              </div>

              <div className="flex flex-wrap gap-1">
                {filters.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    aria-pressed={filter === item.value}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      filter === item.value
                        ? "border-white bg-white text-black"
                        : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3 text-[11px] text-dim">
            <p>
              {loading
                ? "Loading icons…"
                : error
                  ? "Couldn't load the manifest."
                  : `${Math.min(visibleCount, filtered.length)} of ${filtered.length} shown`}
            </p>
            <p className="hidden items-center gap-1.5 sm:flex">
              <kbd className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                /
              </kbd>
              focus search
            </p>
          </div>

            {error ? (
              <div className="mt-3 rounded-2xl border border-border bg-white/[0.02] px-6 py-14 text-center">
                <p className="text-sm font-medium text-foreground">
                  Couldn't load the icon manifest.
                </p>
                <p className="mt-1 text-sm text-muted">
                  The site is running, but the icon data didn't come through.
                </p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-pink/50"
                >
                  Try again
                </button>
              </div>
            ) : loading ? (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-2.5 rounded-xl border border-border bg-white/[0.02] px-3 py-4"
                  >
                    <div className="skeleton-shimmer size-8 rounded-md" />
                    <div className="skeleton-shimmer h-2 w-16 rounded" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="mt-3 flex flex-col items-center gap-3 rounded-2xl border border-border bg-white/[0.02] px-6 py-16 text-center">
                <span className="grid size-12 place-items-center rounded-xl border border-border bg-surface text-muted">
                  <SearchIcon className="size-5" />
                </span>
                <p className="text-sm font-medium text-foreground">
                  No icons match “{query}”
                </p>
                <p className="text-sm text-muted">
                  Try a different name, or reset the filters to see everything.
                </p>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-1 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-pink/50"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                <div
                  key={filter}
                ref={gridRef}
                onKeyDown={onGridKeyDown}
                onPointerMove={onPointerMove}
                className="mt-3 grid animate-skeleton-handoff grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              >
                {visible.map((icon, index) => (
                  <IconCard
                    key={icon.name}
                    icon={icon}
                    index={index}
                    active={activeIndex === index}
                    registerRef={setCardRef(index)}
                    onFocusIndex={setActiveIndex}
                    onSelect={onSelect}
                  />
                ))}
              </div>

              {filtered.length > visibleCount && (
                <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <p className="font-mono text-[11px] text-dim">
                    Showing {Math.min(visibleCount, filtered.length)} of{" "}
                    {filtered.length}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((value) =>
                        Math.min(filtered.length, value + 48),
                      )
                    }
                    className="rounded-lg border border-border bg-surface/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-2"
                  >
                    {filtered.length - visibleCount <= 48
                      ? "Show all"
                      : "Show more"}
                  </button>
                </div>
              )}
            </>
            )}
          </div>
        </div>
    </section>
  );
}