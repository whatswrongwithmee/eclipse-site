"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { fmtVolume, type PolyMarket, type PricePoint } from "@/lib/polymarket";
import { useLivePrices } from "@/hooks/useLivePrices";

const TABS = [
  { label: "1H",  api: "1h"  },
  { label: "1D",  api: "1d"  },
  { label: "1W",  api: "1w"  },
  { label: "1M",  api: "1m"  },
  { label: "ALL", api: "max" },
] as const;
type TabApi = (typeof TABS)[number]["api"];

export function ActiveEvent({
  market,
  initialHistory = [],
}: {
  market: PolyMarket;
  initialHistory?: PricePoint[];
}) {
  const [tab, setTab] = useState<TabApi>("1d");
  const [history, setHistory] = useState<PricePoint[]>(initialHistory);
  // No spinner on first paint if the server already handed us 1D data.
  const [loading, setLoading] = useState(initialHistory.length === 0);
  // After the first render, refetching is normal — track that we've moved past the
  // SSR-prefilled state so we don't skip the very first user-triggered refetch.
  const [hydrated, setHydrated] = useState(false);
  const livePrices = useLivePrices(market.slug, market.outcomePrices, 10_000);
  const yes = Math.round((livePrices[0] ?? 0) * 100);
  const no  = Math.round((livePrices[1] ?? 0) * 100);
  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const yesTokenId = market.clobTokenIds[0];

  const TABS_ORDER: TabApi[] = ["1h", "1d", "1w", "1m", "max"];
  // Listen for global "1"–"5" shortcuts.
  useEffect(() => {
    const onRange = (e: Event) => {
      const value = (e as CustomEvent<{ value: string }>).detail?.value as TabApi | undefined;
      if (value && TABS_ORDER.includes(value)) setTab(value);
    };
    window.addEventListener("eclipse:set-range", onRange);
    return () => window.removeEventListener("eclipse:set-range", onRange);
  }, []);

  useEffect(() => {
    if (!yesTokenId) { setHistory([]); setLoading(false); return; }
    // Skip the very first effect run if we already have SSR data for the default 1D tab.
    if (!hydrated && tab === "1d" && initialHistory.length > 0) {
      setHydrated(true);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/markets/history?tokenId=${yesTokenId}&interval=${tab}`)
      .then((r) => r.json())
      .then((data: PricePoint[]) => { if (!cancelled) setHistory(Array.isArray(data) ? data : []); })
      .catch(() => { if (!cancelled) setHistory([]); })
      .finally(() => { if (!cancelled) { setLoading(false); setHydrated(true); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [yesTokenId, tab]);

  // Project the history into an SVG path within a 360 × 160 viewBox.
  const chart = useMemo(() => {
    if (history.length < 2) return null;
    const W = 360, H = 160;
    const ys = history.map((p) => p.p);
    const lo = Math.max(0, Math.min(...ys) - 0.04);
    const hi = Math.min(1, Math.max(...ys) + 0.04);
    const span = hi - lo || 1;
    const stepX = W / (history.length - 1);
    const pts = history.map((p, i) => ({
      x: i * stepX,
      y: H - ((p.p - lo) / span) * H,
    }));
    const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const area = `${line} L${W},${H} L0,${H} Z`;
    return { line, area, last: pts[pts.length - 1] };
  }, [history]);

  const buy = (side: "yes" | "no") => {
    if (!isConnected) {
      toast.message("Connect a wallet first", { description: "You need to connect to place a trade." });
      openConnectModal?.();
      return;
    }
    toast.success(`Buy ${side === "yes" ? "Yes" : "No"} order queued`, {
      description: `${market.question.slice(0, 60)}…`,
    });
  };

  const closeDate = market.endDate ? new Date(market.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

  return (
      <section className="bg-surface border border-line rounded-[14px] px-4 md:px-6 py-[22px]">
      <div className="flex items-center justify-between mb-[18px]">
        <div className="flex items-center gap-2.5 text-[16px] font-medium">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          Active Event
          <span className="text-muted text-[12px] font-normal">live</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }}
            className="inline-flex items-center gap-2 border border-line-2 rounded-lg px-3 py-1.5 text-[12.5px] text-white/85 hover:bg-white/[0.04] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <circle cx="6" cy="12" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="18" cy="18" r="2" />
              <path d="m8 11 8-4M8 13l8 4" />
            </svg>
            Share
          </button>
          <Link
            href={`/market/${market.slug}`}
            aria-label="Open market"
            className="w-8 h-[30px] grid place-items-center border border-line-2 rounded-lg text-white/85 hover:bg-white/[0.04] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.85fr_1.1fr] gap-6 md:gap-7">
        <div>
          <div className="text-muted text-[10.5px] tracking-[0.12em] font-medium mb-1.5">{market.category}</div>
          <h3 className="text-[17px] font-medium mb-1.5 flex items-center gap-2">
            {market.question}
          </h3>
          <p className="text-muted text-[13px] leading-[1.5] mb-[18px] line-clamp-3">{market.description || "—"}</p>
          <div className="mt-4">
            <div className="text-[13px] font-medium">Yes</div>
            <div className="text-muted text-[12px] mb-2.5 tabular-nums">{yes}% chance</div>
            <button onClick={() => buy("yes")} className="bg-white text-black rounded-lg px-4 py-2.5 text-[13px] font-medium hover:bg-neutral-100 transition-colors">
              Buy Yes {yes}%
            </button>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-[13px] before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-white before:shadow-[0_0_0_4px_rgba(255,255,255,0.12)]">
            Live
          </div>
          <div className="text-muted text-[12px] mt-1 mb-[22px]">Closes {closeDate}</div>
          <div className="text-muted text-[13px] mt-[22px]">24h Vol.</div>
          <div className="text-[26px] font-medium my-1 -tracking-[0.01em] tabular-nums">{fmtVolume(market.volume24h)}</div>
          <div className="text-muted text-[12px]">Total {fmtVolume(market.volume)}</div>

          <div className="mt-[22px]">
            <div className="text-[13px] font-medium">No</div>
            <div className="text-muted text-[12px] mb-2.5 tabular-nums">{no}% chance</div>
            <button onClick={() => buy("no")} className="bg-transparent text-white border border-line-2 rounded-lg px-4 py-2.5 text-[13px] font-medium hover:bg-white/[0.04] transition-colors">
              Buy No {no}%
            </button>
          </div>
        </div>

        <div className="flex flex-col">
          {chart ? (
            <svg
              viewBox="0 0 360 160"
              preserveAspectRatio="none"
              className={`flex-1 min-h-[130px] w-full transition-opacity ${loading ? "opacity-50" : "opacity-100"}`}
            >
              <defs>
                <linearGradient id="ae-grad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="rgba(255,255,255,0.18)" />
                  <stop offset="1" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
              </defs>
              <path d={chart.area} fill="url(#ae-grad)" />
              <path d={chart.line} fill="none" stroke="#fff" strokeWidth={1.6} />
              <circle cx={chart.last.x} cy={chart.last.y} r={3.4} stroke="rgba(255,255,255,0.3)" strokeWidth={3} fill="#fff" />
            </svg>
          ) : (
            <div className="flex-1 min-h-[130px] grid place-items-center text-muted text-[13px]">
              {loading ? "Loading price history…" : "No price data available."}
            </div>
          )}
          <div className="mt-2.5 self-end flex gap-1 bg-surface-2 rounded-lg p-[3px]">
            {TABS.map((t) => (
              <button
                key={t.api}
                onClick={() => setTab(t.api)}
                className={`px-3.5 py-1.5 rounded-md text-[12px] transition-colors ${
                  tab === t.api ? "bg-white/[0.08] text-white" : "text-muted hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
