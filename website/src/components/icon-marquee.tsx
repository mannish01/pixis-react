import type { IconEntry } from "@/lib/icon-code";

export function IconMarquee({ icons }: { icons: IconEntry[] }) {
  if (icons.length === 0) return null;

  const items = icons.slice(0, 20);

  return (
    <section
      aria-label="Pixel art icons"
      className="relative overflow-hidden border-y border-border bg-surface/30 py-4"
    >
      <div className="marquee [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1 ? true : undefined}
              className="marquee-group flex shrink-0 items-center"
            >
              {items.map((icon) => (
                <div
                  key={`${group}-${icon.name}`}
                  className="flex items-center gap-2.5 pr-6"
                >
                  <span className="grid size-8 place-items-center rounded-md border border-border bg-surface/60">
                    <span
                      className="icon-svg size-4 text-zinc-400"
                      dangerouslySetInnerHTML={{ __html: icon.svg }}
                    />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-dim">
                    {icon.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}