"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export function CodeBlock({
  code,
  title,
  language = "tsx",
  compact = false,
}: {
  code: string;
  title?: string;
  language?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      if (!ok) return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-block overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        {title && (
          <span className="font-mono text-[11px] text-muted">{title}</span>
        )}
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-dim">
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
        >
          {copied ? (
            <CheckIcon className="size-3 text-pink" />
          ) : (
            <CopyIcon className="size-3" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        className={`overflow-x-auto bg-black/30 py-3 font-mono text-[11px] leading-relaxed text-zinc-300 ${
          compact ? "px-3" : "px-4"
        }`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}