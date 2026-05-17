import { NextResponse } from "next/server";
import { getPriceHistory } from "@/lib/polymarket";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tokenId = searchParams.get("tokenId") ?? "";
  const interval = (searchParams.get("interval") ?? "1d") as "1h" | "6h" | "1d" | "1w" | "1m" | "max";
  if (!tokenId) return NextResponse.json({ error: "tokenId required" }, { status: 400 });
  const data = await getPriceHistory(tokenId, interval);
  return NextResponse.json(data);
}
