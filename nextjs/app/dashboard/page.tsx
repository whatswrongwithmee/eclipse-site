import { DashboardShell } from "@/components/DashboardShell";
import { HeroCard } from "@/components/HeroCard";
import { TrendingGrid } from "@/components/TrendingGrid";
import { ActiveEvent } from "@/components/ActiveEvent";
import { HowItWorks } from "@/components/HowItWorks";
import { RightRail } from "@/components/RightRail";
import { getPriceHistory, getTrendingMarkets } from "@/lib/polymarket";

export const revalidate = 60;

export default async function DashboardPage() {
  const markets = await getTrendingMarkets(8);
  const active = markets[0];
  const trending = markets.slice(0, 4);
  const leverageOptions = markets.slice(0, 6);

  // Prefetch 1D history of the active event's Yes token so the chart renders
  // immediately on first paint without a client round-trip.
  const activeHistory = active?.clobTokenIds[0]
    ? await getPriceHistory(active.clobTokenIds[0], "1d")
    : [];

  return (
    <DashboardShell rail={<RightRail markets={markets.slice(0, 4)} />}>
      <HeroCard />
      <TrendingGrid markets={trending} />
      {active ? <ActiveEvent market={active} initialHistory={activeHistory} /> : null}
      <HowItWorks events={leverageOptions} />
    </DashboardShell>
  );
}
