import { NextResponse } from "next/server";

const DATA_API = "https://data-api.polymarket.com";

/** Most recent public trades for a market (by condition_id or asset_id). */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const market = searchParams.get("market") ?? "";
  if (!market) return NextResponse.json([]);
  try {
    const r = await fetch(`${DATA_API}/trades?market=${market}&limit=20`, { next: { revalidate: 10 } });
    if (!r.ok) return NextResponse.json([]);
    const d = await r.json();
    return NextResponse.json(
      (Array.isArray(d) ? d : []).map((t: any) => ({
        ts: t.timestamp ?? t.match_time ?? 0,
        side: (t.side ?? "BUY").toUpperCase(),
        outcome: t.outcome ?? t.outcome_index ?? "?",
        price: parseFloat(t.price ?? "0"),
        size: parseFloat(t.size ?? "0"),
        usd: parseFloat(t.usdSize ?? t.usd_size ?? "0") || parseFloat(t.price ?? "0") * parseFloat(t.size ?? "0"),
      }))
    );
  } catch {
    return NextResponse.json([]);
  }
}
