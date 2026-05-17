import { notFound } from "next/navigation";
import Link from "next/link";
import { DashboardShell } from "@/components/DashboardShell";
import { MarketChart } from "@/components/MarketChart";
import { TradeBox } from "@/components/TradeBox";
import { OrderBook } from "@/components/OrderBook";
import { RecentTrades } from "@/components/RecentTrades";
import { WatchStar } from "@/components/WatchStar";
import { getMarketBySlug, getPriceHistory, fmtVolume } from "@/lib/polymarket";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const market = await getMarketBySlug(params.slug);
  if (!market) return { title: "Market — Eclipse" };
  const yes = Math.round((market.outcomePrices[0] ?? 0) * 100);
  const og = `/api/og?title=${encodeURIComponent(market.question)}&yes=${yes}&cat=${encodeURIComponent(market.category)}`;
  return {
    title: `${market.question} — Eclipse`,
    description: market.description?.slice(0, 160) ?? "Live prediction market on Eclipse.",
    openGraph: { images: [og] },
    twitter:   { card: "summary_large_image", images: [og] },
  };
}

export const revalidate = 30;

export default async function MarketPage({ params }: { params: { slug: string } }) {
  const market = await getMarketBySlug(params.slug);
  if (!market) notFound();

  const yesToken = market.clobTokenIds[0];
  const history = yesToken ? await getPriceHistory(yesToken, "1d") : [];

  const yes = Math.round((market.outcomePrices[0] ?? 0) * 100);
  const no  = Math.round((market.outcomePrices[1] ?? 0) * 100);
  const closeDate = market.endDate ? new Date(market.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

  return (
    <DashboardShell>
      <Link href="/explore" className="text-muted text-[13px] hover:text-white inline-flex items-center gap-2 w-fit transition-colors">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        Back to explore
      </Link>

      <header className="grid grid-cols-[1fr_auto] gap-6 items-end">
        <div>
          <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-2">{market.category}</div>
          <div className="flex items-center gap-3">
            <h1 className="text-[28px] font-normal -tracking-[0.01em] leading-tight">{market.question}</h1>
            <WatchStar slug={market.slug} />
          </div>
          <p className="text-muted text-[14px] mt-3 max-w-[760px] leading-[1.55]">{market.description || "—"}</p>
        </div>
        <div className="grid grid-cols-3 gap-6 text-right">
          <Stat label="YES" value={`${yes}%`} accent="text-success" />
          <Stat label="NO"  value={`${no}%`}  accent="text-danger" />
          <Stat label="24H VOL" value={fmtVolume(market.volume24h)} />
        </div>
      </header>

      <section className="grid grid-cols-[1fr_360px] gap-4 items-start">
        <MarketChart tokenId={yesToken ?? ""} initialHistory={history} />
        <TradeBox market={market} />
      </section>

      <section className="grid grid-cols-2 gap-4">
        <OrderBook market={market} />
        <RecentTrades marketId={market.id} />
      </section>

      <section className="grid grid-cols-3 gap-4">
        <InfoCard label="Closes">{closeDate}</InfoCard>
        <InfoCard label="Total volume">{fmtVolume(market.volume)}</InfoCard>
        <InfoCard label="Liquidity">{fmtVolume(market.liquidity)}</InfoCard>
      </section>
    </DashboardShell>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div>
      <div className="text-muted text-[10.5px] tracking-[0.14em] uppercase mb-1">{label}</div>
      <div className={`text-[22px] font-medium -tracking-[0.01em] tabular-nums ${accent ?? ""}`}>{value}</div>
    </div>
  );
}
function InfoCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-surface border border-line rounded-[14px] p-5">
      <div className="text-muted text-[11px] tracking-[0.14em] uppercase mb-2">{label}</div>
      <div className="text-[18px] font-medium tabular-nums">{children}</div>
    </div>
  );
}
