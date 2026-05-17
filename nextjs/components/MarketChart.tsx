"use client";

import { useEffect, useMemo, useState } from "react";
import type { PricePoint } from "@/lib/polymarket";

const RANGES = ["1h", "6h", "1d", "1w", "1m", "max"] as const;
type Range = (typeof RANGES)[number];

export function MarketChart({
  tokenId,
  initialHistory,
  initialRange = "1d",
}: {
  tokenId: string;
  initialHistory: PricePoint[];
  initialRange?: Range;
}) {
  const [range, setRange] = useState<Range>(initialRange);
  const [data, setData] = useState<PricePoint[]>(initialHistory);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (range === initialRange && data === initialHistory) return;
    let cancelled = false;
    setLoading(true);
    fetch(`/api/markets/history?tokenId=${tokenId}&interval=${range}`)
      .then((r) => r.json())
      .then((d: PricePoint[]) => { if (!cancelled) setData(d); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range, tokenId]);

  const { path, area, last, lo, hi } = useMemo(() => {
    if (data.length < 2) return { path: "", area: "", last: { x: 0, y: 0 }, lo: 0, hi: 1 };
    const w = 720, h = 220;
    const ys = data.map((d) => d.p);
    const lo = Math.max(0, Math.min(...ys) - 0.04);
    const hi = Math.min(1, Math.max(...ys) + 0.04);
    const span = hi - lo || 1;
    const stepX = w / (data.length - 1);
    const pts = data.map((d, i) => ({ x: i * stepX, y: h - ((d.p - lo) / span) * h }));
    const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const area = `${path} L${w},${h} L0,${h} Z`;
    return { path, area, last: pts[pts.length - 1], lo, hi };
  }, [data]);

  return (
    <div className="bg-surface border border-line rounded-[14px] p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-medium">Price history</h3>
        <div className="flex gap-1 bg-surface-2 rounded-lg p-[3px]">
          {RANGES.map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md text-[12px] uppercase tracking-wide transition-colors ${range === r ? "bg-white/[0.08] text-white" : "text-muted hover:text-white"}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {data.length < 2 ? (
        <div className="h-[220px] grid place-items-center text-muted text-[13px]">
          {loading ? "Loading…" : "No price data available."}
        </div>
      ) : (
        <svg viewBox="0 0 720 230" preserveAspectRatio="none" className={`w-full h-[260px] transition-opacity ${loading ? "opacity-50" : "opacity-100"}`}>
          <defs>
            <linearGradient id="mc-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="1" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#mc-grad)" />
          <path d={path} fill="none" stroke="#fff" strokeWidth={1.6} />
          <circle cx={last.x} cy={last.y} r={3.4} fill="#fff" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
        </svg>
      )}

      <div className="flex justify-between text-[11.5px] text-muted-2 mt-2 tabular-nums">
        <span>{(lo * 100).toFixed(0)}%</span>
        <span>{data.length ? new Date(data[0].t).toLocaleDateString() : ""}</span>
        <span>{data.length ? new Date(data[data.length - 1].t).toLocaleDateString() : ""}</span>
        <span>{(hi * 100).toFixed(0)}%</span>
      </div>
    </div>
  );
}
