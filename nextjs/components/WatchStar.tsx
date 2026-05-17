"use client";

import { useWatchlist } from "@/hooks/useWatchlist";

/** Star button that toggles a market in the local watchlist. */
export function WatchStar({ slug, className = "" }: { slug: string; className?: string }) {
  const { has, toggle } = useWatchlist();
  const on = has(slug);
  return (
    <button
      type="button"
      aria-label={on ? "Remove from watchlist" : "Add to watchlist"}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(slug); }}
      className={`grid place-items-center w-7 h-7 rounded-md transition-colors ${
        on ? "text-yellow-300 hover:bg-white/[0.05]" : "text-muted-2 hover:text-white hover:bg-white/[0.05]"
      } ${className}`}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.6}>
        <path d="m12 3 3 6 6 .5-4.5 4 1.5 6-6-3-6 3 1.5-6L3 9.5 9 9z" />
      </svg>
    </button>
  );
}
