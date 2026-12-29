"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, StarIcon } from "./icons";

const REPO = "mannish01/pixis-react";

export function GitHubStarButton() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${REPO}`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load star count");
        return response.json() as Promise<{ stargazers_count?: number }>;
      })
      .then((data) => {
        if (typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {
        // Keep the action usable if GitHub API rate limiting or network fails.
      });

    return () => controller.abort();
  }, []);

  return (
    <a
      href={`https://github.com/${REPO}`}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={
        stars === null
          ? "Star the pixis React project on GitHub"
          : `Star the pixis React project on GitHub (${stars.toLocaleString()} stars)`
      }
      className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 py-1.5 pl-2.5 pr-2 text-xs font-medium text-foreground shadow-[0_12px_30px_-22px_black] backdrop-blur transition-colors hover:border-pink/50 hover:bg-surface/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink/60"
    >
      <StarIcon className="size-4 text-pink" />
      <span>Star</span>
      {stars !== null && (
        <>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <span className="font-mono text-[11px] tabular-nums text-muted">
            {stars.toLocaleString()}
          </span>
        </>
      )}
      <ArrowUpRightIcon className="size-3.5 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}