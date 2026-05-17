"use client";

import Link from "next/link";
import { ExploreGrid } from "@/components/ExploreGrid";
import { useWatchlist } from "@/hooks/useWatchlist";
import type { PolyMarket } from "@/lib/polymarket";

export function WatchlistFilter({ markets }: { markets: PolyMarket[] }) {
  const { slugs } = useWatchlist();
  const filtered = markets.filter((m) => slugs.includes(m.slug));

  if (slugs.length === 0) {
    return (
      <div className="bg-surface border border-line rounded-[14px] p-12 text-center">
        <div className="w-12 h-12 rounded-full border border-line-2 grid place-items-center mx-auto mb-4 text-yellow-300">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="m12 3 3 6 6 .5-4.5 4 1.5 6-6-3-6 3 1.5-6L3 9.5 9 9z" />
          </svg>
        </div>
        <h2 className="text-[18px] font-medium mb-2">No saved markets yet</h2>
        <p className="text-muted text-[14px] max-w-[420px] mx-auto mb-5">
          Click the star on any market card to save it here for quick access.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 bg-white text-black rounded-lg px-4 py-2 text-[13px] font-medium hover:bg-neutral-100 transition-colors"
        >
          Browse markets
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="bg-surface border border-line rounded-[14px] p-10 text-center text-muted text-[14px]">
        Your saved markets aren&apos;t in the current top 80. They may have closed, or dropped off the volume leaderboard.
      </div>
    );
  }

  return <ExploreGrid markets={filtered} />;
}
