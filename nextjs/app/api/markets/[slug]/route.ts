import { NextResponse } from "next/server";
import { searchMarkets } from "@/lib/polymarket";

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  // Note: we intentionally talk to the same upstream data provider but keep the
  // user-facing branding generic. Slug -> market lookup.
  const { getMarketBySlug } = await import("@/lib/polymarket");
  const m = await getMarketBySlug(params.slug);
  if (!m) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({
    id: m.id,
    slug: m.slug,
    question: m.question,
    outcomes: m.outcomes,
    outcomePrices: m.outcomePrices,
    volume24h: m.volume24h,
    endDate: m.endDate,
  });
}
