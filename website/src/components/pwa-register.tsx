"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) {
      return;
    }

    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const url = `${base}/sw.js`;

    navigator.serviceWorker.register(url, { updateViaCache: "none" }).catch(() => {
      // Offline install is a progressive enhancement; the site still works online.
    });
  }, []);

  return null;
}