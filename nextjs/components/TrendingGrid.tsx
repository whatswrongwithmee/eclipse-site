import Link from "next/link";
import { PolyMarket, fmtVolume } from "@/lib/polymarket";
import { Sparkline } from "./Sparkline";

/** Server component — receives pre-fetched markets from the parent page. */
export function TrendingGrid({ markets }: { markets: PolyMarket[] }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5 text-[16px] font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M12 21c4-3 5-7 5-10 0-3-2-5-3-2-1-2-3-3-4 0-1-3-3-1-3 2 0 3 1 7 5 10z" />
          </svg>
          Trending Events
          <span className="text-muted text-[12px] font-normal">live</span>
        </div>
        <Link href="/explore" className="text-muted text-[13px] inline-flex items-center gap-2 hover:text-white transition-colors">
          View all
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>

      {markets.length === 0 ? (
        <div className="bg-surface border border-line rounded-xl p-10 text-center text-muted text-[14px]">
          Trending markets will appear here once data loads.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {markets.slice(0, 4).map((ev) => (
            <Link
              key={ev.id}
              href={`/market/${ev.slug}`}
              className="bg-surface border border-line rounded-xl p-4 flex flex-col gap-2.5 min-h-[200px] hover:bg-surface-2 hover:border-line-2 transition-colors"
            >
              <div className="text-muted text-[10.5px] tracking-[0.12em] font-medium">{ev.category}</div>
              <div className="text-[14px] font-medium leading-[1.35] min-h-[38px] line-clamp-2">{ev.question}</div>
              <div className="flex items-baseline gap-0.5 mt-0.5">
                <span className="text-[28px] font-medium leading-none">
                  {Math.round((ev.outcomePrices[0] ?? 0) * 100)}
                </span>
                <span className="text-[14px] text-muted ml-0.5">%</span>
              </div>
              <div className="text-[12px] text-muted">{ev.outcomes[0] ?? "Yes"}</div>
              <Sparkline points={pricesToSparkPoints(ev.outcomePrices[0] ?? 0)} />
              <div className="mt-auto border-t border-line pt-2.5 flex items-center justify-between text-[12px] text-muted">
                <span>{fmtVolume(ev.volume24h)} 24h Vol.</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/** Approximate spark: 12-point gentle drift converging to the current price. */
function pricesToSparkPoints(current: number): number[] {
  const target = 38 - current * 32; // y in [6..38]
  const seed = Math.floor(current * 1000);
  const rand = (i: number) => {
    const x = Math.sin((seed + i) * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  };
  const out: number[] = [];
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const noise = (rand(i) - 0.5) * 8;
    const v = (1 - t) * 30 + t * target + noise;
    out.push(Math.max(2, Math.min(36, v)));
  }
  out[out.length - 1] = target;
  return out;
}
