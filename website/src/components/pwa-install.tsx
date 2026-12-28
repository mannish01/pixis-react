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

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (standalone) setInstalled(true);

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
      }
      return;
    }

    window.alert(
      "To install this app on iPhone, use Share → Add to Home Screen. On Android or desktop, use the browser menu → Install app.",
    );
  };

  if (installed) return null;

  return (
    <button
      type="button"
      onClick={install}
      className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-surface/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
    >
      <DownloadIcon className="size-4" />
      Install app
    </button>
  );
}