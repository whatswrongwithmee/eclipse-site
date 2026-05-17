import { DashboardShell } from "@/components/DashboardShell";
import { WatchlistFilter } from "@/components/WatchlistFilter";
import { getTrendingMarkets } from "@/lib/polymarket";

export const revalidate = 60;

export default async function WatchlistPage() {
  // Pull a wide list of markets server-side; the client filters by localStorage.
  const markets = await getTrendingMarkets(80);
  return (
    <DashboardShell>
      <div className="mb-4">
        <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-1">Saved</div>
        <h1 className="text-[28px] font-normal -tracking-[0.01em] leading-none">Watchlist</h1>
        <p className="text-muted text-[14px] mt-2">
          Markets you starred. Stored in your browser only.
        </p>
      </div>
      <WatchlistFilter markets={markets} />
    </DashboardShell>
  );
}
