"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { PolyMarket } from "@/lib/polymarket";

/**
 * Auto-scrolling, infinite marquee of live markets for the landing hero.
 * Pauses on hover. Uses CSS @keyframes for smoothness and doubles the content
 * so the loop seam is invisible.
 */
export function LiveTicker({ markets }: { markets: PolyMarket[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Speed scales with content width: keep ~50px/s.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const seconds = Math.max(18, half / 50);
    el.style.setProperty("--marquee-duration", `${seconds}s`);
  }, [markets]);

  if (markets.length === 0) return null;
  // Duplicate so we can loop seamlessly with translateX(-50%).
  const items = [...markets, ...markets];

  return (
    <div className="relative overflow-hidden border-y border-line">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-bg to-transparent" />

      <div className="flex items-center gap-2 py-3">
        <span className="text-success font-medium tracking-[0.14em] uppercase shrink-0 pl-5 text-[12px] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Live
        </span>

        <div
          ref={trackRef}
          className="flex items-center gap-2 whitespace-nowrap marquee-track"
          style={{ animation: "eclipse-marquee var(--marquee-duration, 40s) linear infinite" }}
        >
          {items.map((m, i) => {
            const yes = Math.round((m.outcomePrices[0] ?? 0) * 100);
            const up = yes >= 50;
            return (
              <Link
                key={`${m.id}-${i}`}
                href={`/market/${m.slug}`}
                className="inline-flex items-center gap-2 shrink-0 px-3 py-1 rounded-md border border-line hover:bg-surface-2 transition-colors text-[12px]"
              >
                <span className="text-muted text-[10.5px] tracking-[0.14em] uppercase">
                  {m.category.slice(0, 4)}
                </span>
                <span className="text-white/90 max-w-[260px] truncate">{m.question}</span>
                <span className={`tabular-nums ${up ? "text-success" : "text-danger"}`}>{yes}%</span>
              </Link>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        @keyframes eclipse-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track:hover { animation-play-state: paused !important; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
