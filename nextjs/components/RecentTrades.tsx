"use client";

import { useEffect, useState } from "react";

type Trade = { ts: number; side: string; outcome: string | number; price: number; size: number; usd: number };

export function RecentTrades({ marketId }: { marketId: string }) {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetchTrades = async () => {
      try {
        const r = await fetch(`/api/markets/trades?market=${marketId}`, { cache: "no-store" });
        if (!r.ok || cancelled) return;
        const d: Trade[] = await r.json();
        setTrades(Array.isArray(d) ? d.slice(0, 12) : []);
      } catch {/* ignore */}
      finally { if (!cancelled) setLoading(false); }
    };
    fetchTrades();
    const id = setInterval(fetchTrades, 12_000);
    return () => { cancelled = true; clearInterval(id); };
  }, [marketId]);

  return (
    <div className="bg-surface border border-line rounded-[14px] p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-medium">Recent trades</h3>
        <span className="text-muted text-[11.5px]">live</span>
      </div>

      <div className="grid grid-cols-[auto_1fr_1fr_1fr] gap-2 text-[10.5px] tracking-[0.14em] uppercase text-muted-2 mb-1.5">
        <div>Side</div><div>Price</div><div>Size</div><div className="text-right">When</div>
      </div>

      {loading ? (
        <div className="text-muted text-[13px] py-6 text-center">Loading…</div>
      ) : trades.length === 0 ? (
        <div className="text-muted text-[13px] py-6 text-center">No recent trades.</div>
      ) : (
        <div className="flex flex-col divide-y divide-line">
          {trades.map((t, i) => {
            const isYes = String(t.outcome).toLowerCase() === "yes" || t.outcome === 0;
            const isBuy = t.side === "BUY";
            return (
              <div key={i} className="grid grid-cols-[auto_1fr_1fr_1fr] gap-2 py-1.5 text-[12px] tabular-nums">
                <div className={`px-1.5 rounded text-[11px] w-fit ${isBuy ? "bg-success/15 text-success" : "bg-danger/15 text-danger"}`}>
                  {isBuy ? "BUY" : "SELL"} {isYes ? "Y" : "N"}
                </div>
                <div className={isYes ? "text-success" : "text-danger"}>${t.price.toFixed(3)}</div>
                <div className="text-white/85">{t.size.toFixed(2)}</div>
                <div className="text-right text-muted">{relTime(t.ts)}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function relTime(epoch: number) {
  if (!epoch) return "—";
  const ms = (Date.now() - epoch * 1000);
  const s = Math.max(0, Math.floor(ms / 1000));
  if (s < 60) return s + "s";
  const m = Math.floor(s / 60);
  if (m < 60) return m + "m";
  const h = Math.floor(m / 60);
  if (h < 24) return h + "h";
  return Math.floor(h / 24) + "d";
}
