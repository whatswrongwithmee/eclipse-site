import { NextResponse } from "next/server";

/**
 * Live prices for many markets in one request — by clob token id.
 * GET /api/markets/live?tokens=ID1,ID2,ID3
 *
 * Uses the CLOB midpoint endpoint, which returns `{ mid: "0.79" }` per token.
 * Cached for 5s on the edge so we don't hammer Polymarket if many clients poll.
 */
const CLOB = process.env.NEXT_PUBLIC_CLOB_API || "https://clob.polymarket.com";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tokens = (searchParams.get("tokens") ?? "").split(",").filter(Boolean);
  if (tokens.length === 0) return NextResponse.json({});

  const out: Record<string, number> = {};
  await Promise.all(
    tokens.map(async (id) => {
      try {
        const r = await fetch(`${CLOB}/midpoint?token_id=${id}`, { next: { revalidate: 5 } });
        if (!r.ok) return;
        const d = await r.json();
        const mid = parseFloat(d?.mid ?? "");
        if (Number.isFinite(mid)) out[id] = mid;
      } catch {/* ignore single failures */}
    })
  );
  return NextResponse.json(out);
}
