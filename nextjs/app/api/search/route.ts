import { NextResponse } from "next/server";
import { searchMarkets } from "@/lib/polymarket";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const results = await searchMarkets(q, 8);
  return NextResponse.json(
    results.map((m) => ({
      id: m.id,
      slug: m.slug,
      question: m.question,
      category: m.category,
      yes: m.outcomePrices[0] ?? 0,
      no: m.outcomePrices[1] ?? 0,
      volume24h: m.volume24h,
    }))
  );
}
