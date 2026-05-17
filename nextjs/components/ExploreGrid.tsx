"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { MarketOrb } from "@/components/MarketOrb";
import { WatchStar } from "@/components/WatchStar";
import { fmtVolume, type PolyMarket, type PricePoint } from "@/lib/polymarket";

type Props = { markets: PolyMarket[] };

const ALL = "All";
const POLL_MS = 10_000;

export function ExploreGrid({ markets }: Props) {
  // Categories derived from data, with "All" first.
  const categories = useMemo(() => {
    const set = new Set<string>();
    markets.forEach((m) => set.add(m.category));
    return [ALL, ...Array.from(set).sort()];
  }, [markets]);

  const [cat, setCat] = useState<string>(ALL);
  const [q, setQ] = useState("");

  // Live prices keyed by Yes-token id, refreshed every POLL_MS.
  const [livePrices, setLivePrices] = useState<Record<string, number>>({});
  const [delta, setDelta] = useState<Record<string, "up" | "down">>({});
  const prevRef = useRef<Record<string, number>>({});

  const yesTokens = useMemo(
    () => markets.map((m) => m.clobTokenIds[0]).filter(Boolean),
    [markets]
  );

  useEffect(() => {
    if (yesTokens.length === 0) return;
    let cancelled = false;
    const fetchLive = async () => {
      try {
        const r = await fetch(`/api/markets/live?tokens=${yesTokens.slice(0, 80).join(",")}`, { cache: "no-store" });
        if (!r.ok || cancelled) return;
        const data: Record<string, number> = await r.json();
        // Compute deltas
        const newDelta: Record<string, "up" | "down"> = {};
        for (const [id, p] of Object.entries(data)) {
          const prev = prevRef.current[id];
          if (prev !== undefined && Math.abs(prev - p) > 0.001) newDelta[id] = p > prev ? "up" : "down";
        }
        prevRef.current = { ...prevRef.current, ...data };
        setLivePrices((s) => ({ ...s, ...data }));
        if (Object.keys(newDelta).length > 0) {
          setDelta((s) => ({ ...s, ...newDelta }));
          setTimeout(() => {
            setDelta((s) => {
              const copy = { ...s };
              for (const k of Object.keys(newDelta)) delete copy[k];
              return copy;
            });
          }, 1200);
        }
      } catch {/* ignore */}
    };
    fetchLive();
    const id = setInterval(fetchLive, POLL_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, [yesTokens]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return markets.filter((m) => {
      if (cat !== ALL && m.category !== cat) return false;
      if (needle && !m.question.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [markets, cat, q]);

  return (
    <>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-[12px] tracking-[0.18em] uppercase text-white/85 font-medium mr-1">
            Prediction Markets
          </span>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-full border transition-colors ${
                cat === c
                  ? "bg-white text-black border-white"
                  : "bg-surface text-white/85 border-line hover:bg-surface-2"
              }`}
            >
              {c === ALL ? "All" : c.slice(0, 1) + c.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <div className="relative shrink-0">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search markets"
            className="bg-surface border border-line rounded-lg pl-9 pr-3 py-2 text-[12.5px] w-[240px] outline-none focus:border-white/20 placeholder:text-muted-2"
          />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-2">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-line rounded-[14px] p-10 text-center text-muted text-[14px]">
          No markets match these filters.
        </div>
      ) : (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {filtered.map((m) => {
            const tokenId = m.clobTokenIds[0];
            const livePct = tokenId && livePrices[tokenId] !== undefined ? livePrices[tokenId] : m.outcomePrices[0] ?? 0;
            const flash = tokenId ? delta[tokenId] : undefined;
            return (
              <ExploreTile
                key={m.id}
                market={m}
                yesPrice={livePct}
                flash={flash}
              />
            );
          })}
        </section>
      )}
    </>
  );
}

function ExploreTile({
  market, yesPrice, flash,
}: { market: PolyMarket; yesPrice: number; flash?: "up" | "down" }) {
  const [hoverHist, setHoverHist] = useState<PricePoint[] | null>(null);
  const [loadingHover, setLoadingHover] = useState(false);
  const tokenId = market.clobTokenIds[0];

  const yes = yesPrice * 100;
  const yesPct = Math.round(yes);
  const delta = yes - 50;
  const up = delta >= 0;
  const ticker = tickerFromQuestion(market.question);
  const accent = hueFor(market.id);

  const onEnter = async () => {
    if (!tokenId || hoverHist) return;
    setLoadingHover(true);
    try {
      const r = await fetch(`/api/markets/history?tokenId=${tokenId}&interval=1d`);
      if (r.ok) setHoverHist(await r.json());
    } finally { setLoadingHover(false); }
  };

  const flashClass =
    flash === "up"   ? "ring-1 ring-success/50 bg-success/[0.04]" :
    flash === "down" ? "ring-1 ring-danger/50 bg-danger/[0.04]"  :
    "";

  return (
    <Link
      href={`/market/${market.slug}`}
      onMouseEnter={onEnter}
      className={`group bg-surface border border-line rounded-2xl p-4 hover:bg-surface-2 hover:border-line-2 transition-all block relative ${flashClass}`}
    >
      <WatchStar slug={market.slug} className="absolute top-2 right-2" />

      <div className="flex items-start gap-3">
        <MarketOrb icon={market.icon} fallback={ticker.charAt(0)} accentBright={accent.bright} accentDark={accent.dark} />
        <div className="flex-1 min-w-0 text-right pr-7">
          <div className="text-[13px] font-medium uppercase tracking-wide truncate" title={market.question}>
            {ticker}
          </div>
          <div className={`text-[12px] mt-0.5 tabular-nums ${up ? "text-success" : "text-danger"}`}>
            {up ? "+" : ""}{delta.toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="mt-3 text-[26px] font-medium -tracking-[0.01em] tabular-nums leading-none">
        {yesPct}<span className="text-[16px] text-muted ml-0.5">%</span>
        <span className="text-[12px] text-muted-2 font-normal ml-2">Yes</span>
      </div>

      {/* Hover sparkline replaces the question when data is loaded */}
      <div className="mt-2 min-h-[34px]">
        {hoverHist && hoverHist.length > 1 ? (
          <HoverSpark history={hoverHist} />
        ) : (
          <div className="text-[12px] text-muted leading-[1.35] line-clamp-2">{market.question}</div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-line text-[11px]">
        <div>
          <div className="text-muted-2">24h Vol:</div>
          <div className="text-white tabular-nums">{fmtVolume(market.volume24h)}</div>
        </div>
        <div className="text-right">
          <div className="text-muted-2">Leverage:</div>
          <div className="text-white">10×</div>
        </div>
      </div>
    </Link>
  );
}

function HoverSpark({ history }: { history: PricePoint[] }) {
  const w = 180, h = 32;
  const ys = history.map((p) => p.p);
  const lo = Math.max(0, Math.min(...ys) - 0.02);
  const hi = Math.min(1, Math.max(...ys) + 0.02);
  const span = hi - lo || 1;
  const stepX = w / (history.length - 1);
  const pts = history.map((p, i) => `${(i * stepX).toFixed(1)},${(h - ((p.p - lo) / span) * h).toFixed(1)}`).join(" ");
  const up = ys[ys.length - 1] >= ys[0];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={`w-full h-[34px] ${up ? "text-success" : "text-danger"}`}>
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth={1.3} />
    </svg>
  );
}

function tickerFromQuestion(q: string): string {
  const known = ["BITCOIN", "BTC", "ETHEREUM", "ETH", "NVIDIA", "TESLA", "FED", "TRUMP", "BIDEN", "PUTIN", "UKRAINE", "ISRAEL", "RUSSIA", "CHINA"];
  const upper = q.toUpperCase();
  for (const k of known) if (upper.includes(k)) return k.slice(0, 5);
  const words = q.replace(/[?.,]/g, "").split(/\s+/).filter((w) => w.length > 2 && !/^(will|the|by|of|in|on|to|for|and|a|an|is|are|be|or)$/i.test(w));
  if (words.length === 0) return q.slice(0, 4).toUpperCase();
  if (words.length === 1) return words[0].slice(0, 5).toUpperCase();
  return words.slice(0, 3).map((w) => w.charAt(0).toUpperCase()).join("");
}

function hueFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return { bright: `hsl(${h} 72% 58%)`, dark: `hsl(${h} 65% 18%)` };
}
