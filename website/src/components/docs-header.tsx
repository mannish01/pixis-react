"use client";

import { SiteHeader } from "./site-header";

export function DocsHeader() {
  const copy = async (text: string, _message: string) => {
    try {
      await navigator.clipboard.writeText(text);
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
        return ok;
      } catch {
        return false;
      }
    }
  };

  return <SiteHeader variant="docs" onCopyInstall={copy} />;
}