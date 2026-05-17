"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Polls /api/markets/[slug] every `intervalMs` and returns the live outcome prices.
 * Initial value is used while the first request is in flight.
 *
 * To swap polling for true real-time updates later, replace the interval with a
 * WebSocket subscription to wss://ws-subscriptions-clob.polymarket.com/ws/market
 * filtered by clobTokenIds.
 */
export function useLivePrices(slug: string, initial: number[], intervalMs = 10_000) {
  const [prices, setPrices] = useState<number[]>(initial);
  const initialRef = useRef(initial);

  useEffect(() => { setPrices(initialRef.current); }, [slug]);

  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const res = await fetch(`/api/markets/${slug}`, { cache: "no-store" });
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (Array.isArray(data.outcomePrices)) setPrices(data.outcomePrices);
      } catch {/* ignore network blips */}
    };
    tick(); // first refresh sooner than full interval
    const id = setInterval(tick, intervalMs);
    return () => { cancelled = true; clearInterval(id); };
  }, [slug, intervalMs]);

  return prices;
}
