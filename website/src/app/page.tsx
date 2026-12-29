"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { IconEntry } from "@/lib/icon-code";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { IconBrowser } from "@/components/icon-browser";
import { IconMarquee } from "@/components/icon-marquee";
import { IconModal } from "@/components/icon-modal";
import { InUse } from "@/components/in-use";
import { InstallSection } from "@/components/install-section";
import { DocsTeaser } from "@/components/docs-teaser";
import { ScrollProgress } from "@/components/interaction";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const FEATURE_NAMES = [
  "AcademicCap",
  "RocketLaunch",
  "DevicePhoneMobile",
  "Cog6Tooth",
] as const;

export default function Home() {
  const [initialIcons, setInitialIcons] = useState<IconEntry[]>([]);
  const [icons, setIcons] = useState<IconEntry[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState<IconEntry | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const libraryLoadedRef = useRef(false);
  const libraryInFlightRef = useRef(false);

  const loadInitial = useCallback(async () => {
    try {
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const response = await fetch(`${basePath}/initial-icons.json`);
      if (!response.ok) throw new Error("Failed to load initial icons");
      const data = (await response.json()) as IconEntry[];
      setInitialIcons(data);
    } catch {
      setInitialIcons([]);
    }
  }, []);

  const loadLibrary = useCallback(async () => {
    if (libraryLoadedRef.current || libraryInFlightRef.current) return;
    libraryInFlightRef.current = true;
    setLibraryLoading(true);
    setError(false);

    try {
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const response = await fetch(`${basePath}/icons-manifest.json`);
      if (!response.ok) throw new Error("Failed to load icons");
      const data = (await response.json()) as IconEntry[];
      setIcons(data);
      libraryLoadedRef.current = true;
    } catch {
      setError(true);
    } finally {
      libraryInFlightRef.current = false;
      setLibraryLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  useEffect(() => {
    const section = document.getElementById("icons");
    if (!section) return;

    const maybeLoad = () => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 800) {
        observer.disconnect();
        window.removeEventListener("scroll", maybeLoad);
        window.removeEventListener("wheel", maybeLoad);
        window.removeEventListener("touchmove", maybeLoad);
        document.removeEventListener("scroll", maybeLoad, { capture: true });
        void loadLibrary();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          maybeLoad();
        }
      },
      { rootMargin: "800px 0px" },
    );

    observer.observe(section);
    window.addEventListener("scroll", maybeLoad, { passive: true });
    window.addEventListener("wheel", maybeLoad, { passive: true });
    window.addEventListener("touchmove", maybeLoad, { passive: true });
    document.addEventListener("scroll", maybeLoad, {
      passive: true,
      capture: true,
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", maybeLoad);
      window.removeEventListener("wheel", maybeLoad);
      window.removeEventListener("touchmove", maybeLoad);
      document.removeEventListener("scroll", maybeLoad, { capture: true });
    };
  }, [loadLibrary]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const copy = useCallback(
    async (text: string, message: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(message);
        return true;
      } catch {
        try {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand("copy");
          area.remove();
          if (ok) {
            showToast(message);
            return true;
          }
          showToast("Copy failed — select the text manually");
          return false;
        } catch {
          showToast("Copy failed — select the text manually");
          return false;
        }
      }
    },
    [showToast],
  );

  const downloadSvg = useCallback(
    (icon: IconEntry) => {
      const blob = new Blob([icon.svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${icon.name}.svg`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${icon.name}.svg`);
    },
    [showToast],
  );

  const openIcon = useCallback(
  (icon: IconEntry, trigger?: HTMLElement) => {
    openerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setSelected(icon);
  },
  [],
);

  const closeModal = useCallback(() => {
    setSelected(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  const focusSearch = useCallback(() => {
    void loadLibrary();
    document.getElementById("icons")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      document.querySelector<HTMLInputElement>("[data-icon-search]")?.focus();
    }, 350);
  }, [loadLibrary]);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (event.key === "Escape" && selected) {
        event.preventDefault();
        closeModal();
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!selected) focusSearch();
        return;
      }

      if (event.key === "/" && !typing && !selected) {
        event.preventDefault();
        document
          .querySelector<HTMLInputElement>("[data-icon-search]")
          ?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, closeModal, focusSearch]);

  const featured = FEATURE_NAMES.map((name) =>
    initialIcons.find((icon) => icon.name === name),
  ).filter((icon): icon is IconEntry => Boolean(icon));

  const pixelIcon =
    initialIcons.find((icon) => icon.name === "AcademicCap") ??
    initialIcons[0] ??
    null;
  const brandIcon =
    initialIcons.find((icon) => icon.kind === "brand") ?? null;

  return (
    <div id="top" className="relative min-h-screen bg-background">
      <ScrollProgress />
      <SiteHeader onCopyInstall={copy} onSearch={focusSearch} />

      <main className="min-w-0">
        <Hero featured={featured} onSelect={openIcon} />
        <IconMarquee icons={initialIcons.slice(0, 24)} />
        <Features pixelIcon={pixelIcon} brandIcon={brandIcon} />
        <InUse icons={initialIcons} />
        <IconBrowser
          icons={icons}
          loading={libraryLoading}
          error={error}
          onRetry={loadLibrary}
          onLoadLibrary={loadLibrary}
          onSelect={openIcon}
        />
        <InstallSection onCopyInstall={copy} />
        <DocsTeaser />
      </main>

      <SiteFooter />

      {selected && (
        <IconModal
          icon={selected}
          onClose={closeModal}
          onCopy={copy}
          onDownload={downloadSvg}
        />
      )}

      {toast && (
        <div className="toast-in pointer-events-none fixed bottom-4 left-0 right-0 z-[60] flex justify-center px-4">
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-lg border border-border-strong bg-surface-2 px-3 py-2 text-xs text-foreground shadow-lg"
          >
            <span className="size-1.5 rounded-full bg-pink" />
            {toast}
          </div>
        </div>
      )}
    </div>
  );
}