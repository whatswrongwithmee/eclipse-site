"use client";

import { useEffect, useMemo, useState } from "react";
import type { PolyMarket } from "@/lib/polymarket";

type Order = { p: number; s: number };

export function OrderBook({ market }: { market: PolyMarket }) {
  const tokenId = market.clobTokenIds[0];
  const [bids, setBids] = useState<Order[]>([]);
  const [asks, setAsks] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tokenId) return;
    let cancelled = false;
    const fetchBook = async () => {
      try {
        const r = await fetch(`/api/markets/orderbook?tokenId=${tokenId}`, { cache: "no-store" });
        if (!r.ok || cancelled) return;
        const d = await r.json();
        setBids(Array.isArray(d.bids) ? d.bids.slice(0, 6) : []);
        setAsks(Array.isArray(d.asks) ? d.asks.slice(0, 6).reverse() : []);
      } catch {/* ignore */}
      finally { if (!cancelled) setLoading(false); }
    };
    fetchBook();
    const id = setInterval(fetchBook, 7_000);
    return () => { cancelled = true; clearInterval(id); };
  }, [tokenId]);

  const maxSize = useMemo(() => {
    return Math.max(1, ...bids.map((b) => b.s), ...asks.map((a) => a.s));
  }, [bids, asks]);

  return (
    <div className="bg-surface border border-line rounded-[14px] p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-medium">Order book · Yes</h3>
        <span className="text-muted text-[11.5px]">live · {bids.length + asks.length || 0} orders</span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 text-[10.5px] tracking-[0.14em] uppercase text-muted-2 mb-1">
        <div>Price</div><div className="text-center">Size</div><div className="text-right">Total</div>
      </div>

      {loading ? (
        <div className="text-muted text-[13px] py-6 text-center">Loading book…</div>
      ) : (
        <>
          {/* Asks (best ask at bottom, descending price as we go up) */}
          <div className="flex flex-col">
            {asks.map((a, i) => (
              <BookRow key={`a${i}`} order={a} max={maxSize} side="ask" />
            ))}
          </div>
          {bids.length > 0 && asks.length > 0 && (
            <div className="border-y border-line my-1.5 py-1 text-center text-[12px] tabular-nums text-white/90">
              ${((asks[asks.length - 1]?.p + bids[0]?.p) / 2 || 0).toFixed(3)}
              <span className="text-muted text-[11px] ml-1.5">spread</span>
            </div>
          )}
          {/* Bids */}
          <div className="flex flex-col">
            {bids.map((b, i) => (
              <BookRow key={`b${i}`} order={b} max={maxSize} side="bid" />
            ))}
          </div>
          {bids.length === 0 && asks.length === 0 && (
            <div className="text-muted text-[13px] py-6 text-center">Order book is empty.</div>
          )}
        </>
      )}
    </div>
  );
}

function BookRow({ order, max, side }: { order: Order; max: number; side: "bid" | "ask" }) {
  const width = Math.min(100, (order.s / max) * 100);
  const total = order.p * order.s;
  const colour = side === "bid" ? "text-success" : "text-danger";
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] gap-2 relative text-[12px] py-1 tabular-nums">
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 ${side === "bid" ? "left-0 bg-success/10" : "right-0 bg-danger/10"}`}
        style={{ width: `${width}%` }}
      />
      <div className={`relative ${colour}`}>${order.p.toFixed(3)}</div>
      <div className="relative text-center text-white/85">{order.s.toFixed(2)}</div>
      <div className="relative text-right text-muted">${total.toFixed(2)}</div>
    </div>
  );
}
