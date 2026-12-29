"use client";

import { useEffect, useState } from "react";
import { DownloadIcon } from "./icons";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string; platform: string }>;
};

export function PwaInstall() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (standalone) setInstalled(true);

    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        await promptEvent.userChoice;
      } finally {
        setPromptEvent(null);
        setInstructionsOpen(false);
      }
      return;
    }

    setInstructionsOpen(true);
  };

  if (installed) return null;

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={install}
          aria-expanded={instructionsOpen}
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-surface/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
        >
          <DownloadIcon className="size-4" />
          Install app
        </button>
        <button
          type="button"
          onClick={() => setInstructionsOpen((value) => !value)}
          aria-expanded={instructionsOpen}
          className="inline-flex w-fit items-center gap-1 rounded-lg px-2 py-2 text-xs text-muted transition-colors hover:text-foreground"
        >
          {instructionsOpen ? "Hide steps" : "How to install"}
        </button>
      </div>

      {instructionsOpen && (
        <div
          role="region"
          aria-label="Install instructions"
          className="mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-border bg-surface/80 p-3 text-xs leading-relaxed text-muted"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium text-foreground">
              {isIOS ? "Install on iPhone or iPad" : "Install this app"}
            </p>
            <button
              type="button"
              onClick={() => setInstructionsOpen(false)}
              aria-label="Close install instructions"
              className="grid size-6 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              ×
            </button>
          </div>
          {isIOS ? (
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>Open this site in Safari.</li>
              <li>Tap the Share button.</li>
              <li>Choose “Add to Home Screen.”</li>
            </ol>
          ) : (
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>Open this site in your browser.</li>
              <li>Open the browser menu.</li>
              <li>Choose “Install app” or “Add to Home screen.”</li>
            </ol>
          )}
          <p className="mt-2 text-dim">
            If you don’t see an install option, use a supported browser such as
            Chrome, Edge, Safari, or Firefox.
          </p>
        </div>
      )}
    </div>
  );
}