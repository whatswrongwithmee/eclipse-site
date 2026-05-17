"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Live price subscription. Tries the public Polymarket CLOB WebSocket first;
 * falls back to /api/markets/live polling if the socket fails or never opens.
 *
 * Returns { prices, source } — `source` is "ws" while the socket is healthy,
 * "poll" when we degraded to polling.
 */
export function useLivePricesWS(slugs: string[], tokensById: Record<string, string[]>, pollMs = 10_000) {
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [source, setSource] = useState<"ws" | "poll" | "idle">("idle");
  const wsRef = useRef<WebSocket | null>(null);
  const pollTimerRef = useRef<number | null>(null);

  // Flat list of every Yes-token we care about.
  const tokens = slugs.flatMap((s) => tokensById[s] ?? []).filter(Boolean);

  useEffect(() => {
    if (tokens.length === 0) return;
    let cancelled = false;

    const startPolling = () => {
      const tick = async () => {
        try {
          const r = await fetch(`/api/markets/live?tokens=${tokens.slice(0, 80).join(",")}`, { cache: "no-store" });
          if (!r.ok || cancelled) return;
          const data: Record<string, number> = await r.json();
          setPrices((s) => ({ ...s, ...data }));
        } catch {/* ignore */}
      };
      tick();
      pollTimerRef.current = window.setInterval(tick, pollMs);
      setSource("poll");
    };

    const stopPolling = () => {
      if (pollTimerRef.current) { clearInterval(pollTimerRef.current); pollTimerRef.current = null; }
    };

    const tryWS = () => {
      try {
        const ws = new WebSocket("wss://ws-subscriptions-clob.polymarket.com/ws/market");
        wsRef.current = ws;
        let opened = false;
        const watchdog = setTimeout(() => { if (!opened) { try { ws.close(); } catch {} startPolling(); } }, 4000);
        ws.onopen = () => {
          opened = true;
          clearTimeout(watchdog);
          ws.send(JSON.stringify({ type: "Market", assets_ids: tokens.slice(0, 80) }));
          setSource("ws");
        };
        ws.onmessage = (e) => {
          try {
            const msg = typeof e.data === "string" ? JSON.parse(e.data) : null;
            if (!msg) return;
            // Polymarket can send either a single event or an array.
            const events = Array.isArray(msg) ? msg : [msg];
            const next: Record<string, number> = {};
            for (const ev of events) {
              const tokenId = ev.asset_id ?? ev.market;
              const mid = parseFloat(ev.midpoint ?? ev.price ?? "");
              if (tokenId && Number.isFinite(mid)) next[tokenId] = mid;
            }
            if (Object.keys(next).length > 0) setPrices((s) => ({ ...s, ...next }));
          } catch {/* ignore */}
        };
        ws.onerror = () => { try { ws.close(); } catch {} };
        ws.onclose = () => {
          if (!cancelled && source === "ws") {
            setSource("poll");
            startPolling();
          } else if (!cancelled && source === "idle") {
            startPolling();
          }
        };
      } catch {
        startPolling();
      }
    };

    tryWS();

    return () => {
      cancelled = true;
      stopPolling();
      try { wsRef.current?.close(); } catch {}
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokens.join(",")]);

  return { prices, source };
}
