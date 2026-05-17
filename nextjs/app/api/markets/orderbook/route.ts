import { NextResponse } from "next/server";

const CLOB = process.env.NEXT_PUBLIC_CLOB_API || "https://clob.polymarket.com";

/** Top-of-book bids/asks for one outcome token. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tokenId = searchParams.get("tokenId") ?? "";
  if (!tokenId) return NextResponse.json({ error: "tokenId required" }, { status: 400 });
  try {
    const r = await fetch(`${CLOB}/book?token_id=${tokenId}`, { next: { revalidate: 5 } });
    if (!r.ok) return NextResponse.json({ bids: [], asks: [] });
    const d = await r.json();
    // Polymarket returns { bids: [{price, size}], asks: [{price, size}] }
    return NextResponse.json({
      bids: (d.bids ?? []).slice(0, 10).map((b: any) => ({ p: parseFloat(b.price), s: parseFloat(b.size) })),
      asks: (d.asks ?? []).slice(0, 10).map((a: any) => ({ p: parseFloat(a.price), s: parseFloat(a.size) })),
    });
  } catch {
    return NextResponse.json({ bids: [], asks: [] });
  }
}
