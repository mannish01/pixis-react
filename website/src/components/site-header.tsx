"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CopyButton } from "./interaction";
import { ThemeToggle } from "./theme-toggle";
import {
  BookIcon,
  CloseIcon,
  LogoMark,
  MenuIcon,
  SearchIcon,
  TerminalIcon,
} from "./icons";

import { internalPath } from "@/lib/base-path";

const HOME_LINKS = [
  { href: "#icons", label: "Library" },
  { href: "/docs", label: "Docs" },
  { href: "#spec", label: "Spec" },
  { href: "#install", label: "Install" },
] as const;

const DOCS_LINKS = [
  { href: "/#icons", label: "Library" },
  { href: "/docs", label: "Docs" },
  { href: "/#spec", label: "Spec" },
  { href: "/#install", label: "Install" },
] as const;

export function SiteHeader({
  onCopyInstall,
  onSearch,
  variant = "home",
}: {
  onCopyInstall: (text: string, message: string) => Promise<boolean>;
  onSearch?: () => void;
  variant?: "home" | "docs";
}) {
  const pathname = usePathname();
  const isDocs = variant === "docs" || Boolean(pathname?.startsWith("/docs"));
  const integrated = !isDocs;
  const links = isDocs ? DOCS_LINKS : HOME_LINKS;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState(isDocs ? "docs" : "");
  const headerRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (isDocs) {
      setActive("docs");
      return;
    }

    const sections = HOME_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter((section): section is HTMLElement => section !== null);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isDocs]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onRoute = () => setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onRoute);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onRoute);
    };
  }, [open, pathname]);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const id = window.setTimeout(() => searchRef.current?.focus(), 20);
    return () => clearTimeout(id);
  }, [searchOpen]);

  const closeMenu = () => setOpen(false);

  const runSearch = () => {
    if (isDocs) {
      document
        .getElementById("docs-search")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => {
        document.getElementById("docs-search")?.focus();
      }, 350);
      return;
    }
    onSearch?.();
  };

  const submitSearch = () => {
    setSearchOpen(false);
    runSearch();
  };

  const handleSearch = () => {
    if (searchOpen) {
      setSearchOpen(false);
      return;
    }
    setSearchOpen(true);
    window.setTimeout(() => searchRef.current?.focus(), 30);
  };

  return (
    <header
      ref={headerRef}
      className={`${
        isDocs
          ? "sticky top-0 z-40 border-b backdrop-blur-xl transition-colors " +
            (scrolled
              ? "border-border/70 bg-background shadow-[0_12px_40px_-30px_black]"
              : "border-transparent bg-background")
          : `pointer-events-none sticky top-0 z-40 transition-colors ${scrolled ? "bg-background/80 backdrop-blur-xl" : "bg-transparent"}`
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 ${
          isDocs ? "h-16" : "pointer-events-auto py-4"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5" onClick={closeMenu}>
          <LogoMark className="transition-transform duration-300 group-hover:scale-110" />
          <span className="font-mono text-[13px] font-medium tracking-[-0.02em] text-foreground">
            pixis
          </span>
          <span className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim md:inline">
            v0.5.0
          </span>
        </a>

        <nav className="hidden md:block" aria-label="Sections">
          <div
            className={`flex items-center gap-1 ${
              isDocs
                ? "rounded-full border border-border/70 bg-surface/40 p-1"
                : ""
            }`}
          >
            {links.map((link) => {
              const isActive = isDocs
                ? link.href === "/docs"
                : active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={internalPath(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
                    isActive
                      ? "bg-surface-2 text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label === "Docs" && <BookIcon className="size-3.5" />}
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleSearch}
            aria-label={isDocs ? "Search documentation" : "Search icons"}
            aria-expanded={searchOpen}
            aria-controls="header-search-popover"
            className="hidden items-center gap-2 rounded-lg border border-border bg-surface/60 px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground sm:flex"
          >
            <SearchIcon className="size-3.5" />
            <span>{isDocs ? "Docs" : "Search"}</span>
            <kbd className="ml-1 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={handleSearch}
            aria-label={isDocs ? "Search documentation" : "Search icons"}
            aria-expanded={searchOpen}
            aria-controls="header-search-popover"
            className="grid size-8 place-items-center rounded-lg border border-border bg-surface/60 text-muted transition-colors hover:border-border-strong hover:text-foreground sm:hidden"
          >
            <SearchIcon className="size-4" />
          </button>

          <div className="hidden sm:block">
            <CopyButton
              onCopy={onCopyInstall}
              text="npm install @mannish01/pixis-react"
              message="Install command copied"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-white/90">
              <TerminalIcon className="size-3.5" />
              <span>npm install</span>
            </CopyButton>
          </div>

          <div className="flex items-center gap-1 sm:hidden">
            <button
              type="button"
              onClick={() => {
                void onCopyInstall("npm install @mannish01/pixis-react", "Install command copied");
              }}
              aria-label="Copy install command"
              className="grid size-8 place-items-center rounded-lg border border-border bg-surface/60 text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <TerminalIcon className="size-4 text-pink" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-8 place-items-center rounded-lg border border-border bg-surface/60 text-foreground transition-colors hover:border-border-strong"
            >
              {open ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div
          id="header-search-popover"
          className="pointer-events-auto absolute left-1/2 top-full z-50 w-[min(92vw,26rem)] -translate-x-1/2 pt-3"
        >
          <div className="origin-top rounded-2xl border border-border bg-surface/95 p-2 shadow-[0_24px_80px_-30px_black] backdrop-blur-xl animate-scale-in">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-black/30 px-3 py-2.5 focus-within:border-white/40">
              <SearchIcon className="size-4 shrink-0 text-dim" />
              <input
                ref={searchRef}
                type="text"
                placeholder={isDocs ? "Search docs…" : "Search icons…"}
                aria-label={isDocs ? "Search documentation" : "Search icons"}
                autoComplete="off"
                autoFocus
                className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-dim focus:outline-none"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    submitSearch();
                  }
                  if (event.key === "Escape") {
                    event.preventDefault();
                    setSearchOpen(false);
                  }
                }}
              />
              <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim sm:inline">
                ↵
              </kbd>
            </div>
          </div>
        </div>
      )}

      {open && (
        <div
          id="mobile-menu"
          className="pointer-events-auto animate-scale-in border-t border-border bg-background px-4 py-3 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {links.map((link) => {
              const isActive = isDocs
                ? link.href === "/docs"
                : active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={internalPath(link.href)}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-surface-2 text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label === "Docs" && <BookIcon className="size-4" />}
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                handleSearch();
              }}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <SearchIcon className="size-3.5" />
              Search {isDocs ? "docs" : "icons"}
              <kbd className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                /
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                void onCopyInstall("npm install @mannish01/pixis-react", "Install command copied");
              }}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <TerminalIcon className="size-3.5 text-pink" />
              npm install
            </button>
          </div>
          <p className="mt-3 font-mono text-[10px] text-dim">
            v0.5.0 · 0 runtime deps
          </p>
        </div>
      )}
    </header>
  );
}