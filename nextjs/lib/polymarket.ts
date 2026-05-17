/**
 * Polymarket Gamma + CLOB API client.
 * Gamma is the public read-only metadata API. CLOB exposes price history & order book.
 * Docs: https://docs.polymarket.com
 */

const GAMMA = process.env.NEXT_PUBLIC_GAMMA_API || "https://gamma-api.polymarket.com";
const CLOB  = process.env.NEXT_PUBLIC_CLOB_API  || "https://clob.polymarket.com";

export interface PolyMarket {
  id: string;
  slug: string;
  question: string;
  description: string;
  outcomes: string[];        // ["Yes","No"]
  outcomePrices: number[];   // [0.79, 0.21]
  clobTokenIds: string[];    // CLOB asset ids matching each outcome
  volume: number;
  volume24h: number;
  liquidity: number;
  endDate: string;
  active: boolean;
  closed: boolean;
  image: string;
  icon: string;
  category: string;
  tags: string[];
}

function safeParse<T>(s: unknown, fallback: T): T {
  if (typeof s !== "string") return Array.isArray(s) ? (s as T) : fallback;
  try { return JSON.parse(s) as T; } catch { return fallback; }
}

function parseMarket(raw: any): PolyMarket {
  const outcomes = safeParse<string[]>(raw.outcomes, []);
  const outcomePricesRaw = safeParse<string[] | number[]>(raw.outcomePrices, []);
  const outcomePrices = (outcomePricesRaw as Array<string | number>).map(
    (p) => (typeof p === "string" ? parseFloat(p) : p)
  );
  const clobTokenIds = safeParse<string[]>(raw.clobTokenIds, []);
  const tags: string[] = Array.isArray(raw.tags)
    ? raw.tags.map((t: any) => (typeof t === "string" ? t : t?.label)).filter(Boolean)
    : [];

  return {
    id: String(raw.id ?? raw.conditionId ?? raw.slug),
    slug: raw.slug,
    question: raw.question,
    description: raw.description ?? "",
    outcomes,
    outcomePrices,
    clobTokenIds,
    volume: Number(raw.volume ?? 0),
    volume24h: Number(raw.volume24hr ?? raw.volume24h ?? 0),
    liquidity: Number(raw.liquidity ?? 0),
    endDate: raw.endDate ?? raw.endDateIso ?? "",
    active: Boolean(raw.active),
    closed: Boolean(raw.closed),
    image: raw.image ?? raw.icon ?? "",
    icon: raw.icon ?? raw.image ?? "",
    category: (tags[0] || "MARKETS").toUpperCase(),
    tags,
  };
}

interface FetchOpts { revalidate?: number; noStore?: boolean; }

async function gammaFetch(path: string, opts: FetchOpts = {}): Promise<any> {
  const init: RequestInit & { next?: { revalidate?: number } } = {};
  if (opts.noStore) init.cache = "no-store";
  else init.next = { revalidate: opts.revalidate ?? 60 };
  const res = await fetch(`${GAMMA}${path}`, init);
  if (!res.ok) throw new Error(`Gamma API ${res.status}: ${path}`);
  return res.json();
}

/** Trending: top markets sorted by 24h volume. Binary (Yes/No) only. */
export async function getTrendingMarkets(limit = 6): Promise<PolyMarket[]> {
  try {
    const data = await gammaFetch(
      `/markets?limit=40&active=true&closed=false&order=volume24hr&ascending=false`,
      { revalidate: 60 }
    );
    const arr: any[] = Array.isArray(data) ? data : [];
    return arr
      .map(parseMarket)
      .filter((m) => m.outcomes.length === 2 && m.outcomePrices.length === 2 && m.clobTokenIds.length === 2)
      .slice(0, limit);
  } catch (err) {
    console.error("getTrendingMarkets failed:", err);
    return [];
  }
}

export async function getMarketBySlug(slug: string): Promise<PolyMarket | null> {
  try {
    const data = await gammaFetch(`/markets?slug=${encodeURIComponent(slug)}`, { revalidate: 30 });
    const arr: any[] = Array.isArray(data) ? data : [];
    return arr[0] ? parseMarket(arr[0]) : null;
  } catch (err) {
    console.error("getMarketBySlug failed:", err);
    return null;
  }
}

/**
 * Lightweight search. Gamma doesn't expose a full-text endpoint, so we pull a fresh
 * volume-sorted page and filter client-side. Good enough for top-of-list lookups.
 */
export async function searchMarkets(query: string, limit = 8): Promise<PolyMarket[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  try {
    const data = await gammaFetch(
      `/markets?limit=200&active=true&closed=false&order=volume24hr&ascending=false`,
      { revalidate: 30 }
    );
    const arr: any[] = Array.isArray(data) ? data : [];
    return arr
      .map(parseMarket)
      .filter((m) => m.outcomes.length === 2 && m.question.toLowerCase().includes(q))
      .slice(0, limit);
  } catch (err) {
    console.error("searchMarkets failed:", err);
    return [];
  }
}

export interface PricePoint { t: number; p: number; }

/**
 * Price history for a single outcome token from the CLOB.
 * interval: 1h | 6h | 1d | 1w | 1m | max
 */
export async function getPriceHistory(
  tokenId: string,
  interval: "1h" | "6h" | "1d" | "1w" | "1m" | "max" = "1d"
): Promise<PricePoint[]> {
  try {
    const url = `${CLOB}/prices-history?market=${tokenId}&interval=${interval}&fidelity=120`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`CLOB ${res.status}`);
    const data = await res.json();
    const points: any[] = data?.history ?? [];
    return points.map((p) => ({ t: p.t * 1000, p: Number(p.p) }));
  } catch (err) {
    console.error("getPriceHistory failed:", err);
    return [];
  }
}

/** Formatters */
export function fmtUsd(n: number, frac = 0): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: frac, maximumFractionDigits: frac });
}
export function fmtVolume(n: number): string {
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000)     return "$" + (n / 1_000).toFixed(1) + "K";
  return "$" + n.toFixed(0);
}
export function pct(p: number): number { return Math.round(p * 100); }
