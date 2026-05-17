import { DashboardShell } from "@/components/DashboardShell";
import { ExploreGrid } from "@/components/ExploreGrid";
import { getTrendingMarkets, fmtVolume } from "@/lib/polymarket";

export const revalidate = 60;

export default async function ExplorePage() {
  const markets = await getTrendingMarkets(40);
  const totalVol = markets.reduce((s, m) => s + m.volume24h, 0);

  return (
    <DashboardShell>
      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-1">Markets · Live</div>
          <h1 className="text-[28px] font-normal -tracking-[0.01em] leading-none">Explore events</h1>
        </div>
        <div className="text-right">
          <div className="text-muted text-[11px] tracking-[0.14em] uppercase mb-1">Total 24h volume</div>
          <div className="text-[20px] font-medium -tracking-[0.01em] tabular-nums">{fmtVolume(totalVol)}</div>
        </div>
      </div>

      {markets.length === 0 ? (
        <div className="bg-surface border border-line rounded-[14px] p-10 text-center text-muted text-[14px]">
          Markets are temporarily unavailable.
        </div>
      ) : (
        <ExploreGrid markets={markets} />
      )}
    </DashboardShell>
  );
}
