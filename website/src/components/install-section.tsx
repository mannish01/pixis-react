"use client";

import { useState } from "react";

import { CheckIcon } from "./icons";
import { CopyButton } from "./interaction";

const PACKAGE_MANAGERS = [
  { id: "npm", label: "npm", command: "npm install @mannish01/pixis-react" },
  { id: "pnpm", label: "pnpm", command: "pnpm add @mannish01/pixis-react" },
  { id: "yarn", label: "yarn", command: "yarn add @mannish01/pixis-react" },
  { id: "bun", label: "bun", command: "bun add @mannish01/pixis-react" },
];

export function InstallSection({ onCopyInstall }: {
  onCopyInstall: (text: string, message: string) => Promise<boolean>;
}) {
  const [packageManager, setPackageManager] =
    useState<(typeof PACKAGE_MANAGERS)[number]>(PACKAGE_MANAGERS[0]);
  const command = packageManager.command;
  return (
    <section
      id="install"
      className="scroll-mt-24 border-t border-border bg-surface/30 py-20 sm:py-24"
    >
      <div className="mx-auto grid min-w-0 max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
            Installation
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            One install. Zero setup.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            @mannish01/pixis-react ships as a tree-shakable ESM and CJS package with type
            declarations. Drop an icon in and inherit{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              currentColor
            </code>{" "}
            automatically.
          </p>

          <div className="mt-6 flex flex-wrap gap-1" role="group" aria-label="Package manager">
            {PACKAGE_MANAGERS.map((manager) => (
              <button
                key={manager.id}
                type="button"
                onClick={() => setPackageManager(manager)}
                aria-pressed={packageManager.id === manager.id}
                className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                  packageManager.id === manager.id
                    ? "border-white bg-white text-black"
                    : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                {manager.label}
              </button>
            ))}
          </div>

          <div className="glass-panel min-w-0 backdrop-blur-xl mt-3 flex items-center gap-2 rounded-xl border border-border bg-black/40 p-2 pl-4">
            <span className="font-mono text-sm text-pink">$</span>
            <code className="flex-1 truncate font-mono text-[13px] text-foreground">
              {command}
            </code>
            <CopyButton
              onCopy={onCopyInstall}
              text={command}
              message="Install command copied"
              className="inline-flex items-center gap-1.5 rounded-lg bg-pink-soft px-2.5 py-1.5 text-xs font-medium text-pink transition-colors hover:bg-pink/20"
            >
              Copy
            </CopyButton>
          </div>

          <ul className="mt-6 space-y-2.5 text-sm text-muted">
            <li className="flex gap-2">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
              A complete set of pixel-art and brand marks
            </li>
            <li className="flex gap-2">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
              Tree-shakable ESM + CommonJS with types
            </li>
            <li className="flex gap-2">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-pink" />
              React 18+ · MIT licensed
            </li>
          </ul>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="glass-panel min-w-0 backdrop-blur-xl rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="font-mono text-[11px] text-muted">usage.tsx</span>
              <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-dim">
                React
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
              {`import { Home, Settings } from "@mannish01/pixis-react";

export function App() {
  return (
    <div className="flex items-center gap-2">
      <Home size={32} />
      <Settings size={32} />
    </div>
  );
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}