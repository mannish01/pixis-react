import type { ReactNode } from "react";
import type { IconEntry } from "@/lib/icon-code";
import { Reveal } from "./interaction";

function Icon({
  icon,
  className = "",
}: {
  icon: IconEntry | null;
  className?: string;
}) {
  if (!icon) return <span className={`inline-block ${className}`} aria-hidden="true" />;
  return (
    <span
      className={`icon-svg ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icon.svg }}
    />
  );
}

function Mockup({
  title,
  body,
  children,
  className = "",
}: {
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={`flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 ${className}`}
    >
      <div className="border-b border-border px-4 py-3">
        <h3 className="font-display text-sm font-medium text-foreground">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{body}</p>
      </div>
      <div className="flex flex-1 items-center justify-center bg-black/20 p-4">
        {children}
      </div>
    </Reveal>
  );
}

const NAV = [
  { label: "Home", icon: "Home" },
  { label: "Inbox", icon: "Inbox" },
  { label: "Reports", icon: "ChartBar" },
  { label: "Documents", icon: "Folder" },
  { label: "Settings", icon: "Cog6Tooth" },
];

const TABS = [
  { label: "Home", icon: "Home" },
  { label: "Search", icon: "MagnifyingGlass" },
  { label: "Saved", icon: "Heart" },
  { label: "Profile", icon: "User" },
];

const ACTIONS = [
  { label: "Send", icon: "PaperAirplane", primary: true },
  { label: "Download", icon: "ArrowDownTray", primary: false },
  { label: "Share", icon: "Share", primary: false },
  { label: "Delete", icon: "Trash", primary: false },
];

export function InUse({ icons }: { icons: IconEntry[] }) {
  const find = (name: string) => icons.find((icon) => icon.name === name) ?? null;

  return (
    <section className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-pink">
                In use
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Right at home <span className="text-muted">in your product.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Small icons in real interfaces: sidebars, notifications, tab bars,
              actions, players, and checkout states.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Mockup
            title="Sidebars"
            body="Nav icons that answer the pointer."
            className="lg:col-span-5"
          >
            <nav
              aria-label="Example sidebar"
              className="w-full max-w-[220px] rounded-xl border border-border bg-surface p-2 shadow-[0_18px_50px_-30px_black]"
            >
              {NAV.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-sm ${
                    index === 1
                      ? "bg-surface-2 text-foreground"
                      : "text-muted"
                  }`}
                >
                  <Icon icon={find(item.icon)} className="size-4" />
                  <span className="truncate text-xs">{item.label}</span>
                  {index === 1 && (
                    <span className="ml-auto grid size-4 place-items-center rounded-full bg-pink-soft font-mono text-[9px] text-pink">
                      3
                    </span>
                  )}
                </div>
              ))}
            </nav>
          </Mockup>

          <Mockup
            title="Notifications"
            body="A bell that rings when something happens."
            className="lg:col-span-7"
          >
            <div className="w-full max-w-[340px] rounded-xl border border-border bg-surface p-3.5 shadow-[0_18px_50px_-30px_black]">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pink-soft text-pink">
                  <Icon icon={find("BellAlert")} className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Maya commented
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    “Love the new onboarding flow.”
                  </p>
                </div>
                <span className="text-[10px] text-dim">now</span>
              </div>
            </div>
          </Mockup>

          <Mockup
            title="Tab bars"
            body="Tabs that feel tapped."
            className="lg:col-span-2"
          >
            <div className="flex w-full max-w-[300px] items-center justify-around rounded-xl border border-border bg-surface px-2 py-2.5">
              {TABS.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col items-center gap-1 text-[9px] ${
                    index === 0 ? "text-pink" : "text-muted"
                  }`}
                >
                  <Icon icon={find(item.icon)} className="size-5" />
                  {item.label}
                </div>
              ))}
            </div>
          </Mockup>

          <Mockup
            title="Buttons"
            body="Actions that show what they do."
            className="lg:col-span-2"
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              {ACTIONS.map((action) => (
                <span
                  key={action.label}
                  className={`flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium ${
                    action.primary
                      ? "bg-pink text-black"
                      : "border border-border bg-surface text-foreground"
                  }`}
                >
                  <Icon icon={find(action.icon)} className="size-3.5" />
                  {action.label}
                </span>
              ))}
            </div>
          </Mockup>

          <Mockup
            title="Media"
            body="Controls with a little life."
            className="lg:col-span-2"
          >
            <div className="w-full max-w-[320px] rounded-xl border border-border bg-surface p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-pink-soft text-pink">
                  <Icon icon={find("MusicalNote")} className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    Late Night Drive
                  </p>
                  <p className="truncate text-xs text-muted">The Midnight Hours</p>
                </div>
              </div>
              <div className="mt-4 h-1 rounded-full bg-surface-2">
                <div className="h-full w-2/5 rounded-full bg-pink" />
              </div>
              <div className="mt-3 flex items-center justify-center gap-5 text-muted">
                <Icon icon={find("Backward")} className="size-4" />
                <span className="grid size-8 place-items-center rounded-full bg-foreground text-black">
                  <Icon icon={find("Pause")} className="size-3.5" />
                </span>
                <Icon icon={find("Forward")} className="size-4" />
              </div>
            </div>
          </Mockup>

          <Mockup
            title="Commerce"
            body="Every step of a checkout, confirmed."
            className="lg:col-span-6"
          >
            <div className="w-full max-w-[360px] rounded-xl border border-border bg-surface p-4">
              <div className="flex items-center gap-2">
                <Icon icon={find("ShoppingCart")} className="size-4 text-pink" />
                <span className="text-sm font-medium text-foreground">Your cart</span>
                <span className="ml-auto text-xs text-dim">2 items</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-muted">
                <Icon icon={find("CreditCard")} className="size-4" />
                •••• 4242
              </div>
              <div className="mt-4 flex h-9 items-center justify-center gap-2 rounded-lg bg-pink text-xs font-medium text-black">
                <Icon icon={find("CheckCircle")} className="size-4" />
                Pay $48.00
              </div>
            </div>
          </Mockup>
        </div>
      </div>
    </section>
  );
}