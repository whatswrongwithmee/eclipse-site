# Eclipse — Next.js

Prediction market UI on top of **Polymarket** (Gamma + CLOB) built with Next 14 (App Router), TypeScript, Tailwind, RainbowKit + wagmi, Framer Motion, and Sonner.

## Run

```bash
cd nextjs
cp .env.local.example .env.local   # add NEXT_PUBLIC_WC_PROJECT_ID
npm install
npm run dev
```

Open <http://localhost:3000>.

> Without a real `NEXT_PUBLIC_WC_PROJECT_ID` the wallet connect modal still opens but only injected wallets (MetaMask) will work reliably. Grab a free Project ID at <https://cloud.walletconnect.com>.

## What's wired up

| Feature | Where | Notes |
| --- | --- | --- |
| Real Polymarket data | `lib/polymarket.ts` | Gamma API for markets, CLOB for price history. Filters to binary Yes/No markets. |
| Live search | `components/SearchBar.tsx` + `app/api/search/route.ts` | Debounced 220ms, dropdown with Yes/No %. |
| Market detail page | `app/market/[slug]/page.tsx` | Full chart with range tabs (1h / 6h / 1d / 1w / 1m / max), trade box, key stats. |
| Wallet connect | RainbowKit + wagmi, `components/Providers.tsx` | Polygon + Mainnet. The Custom button matches the dark UI. |
| Page transitions | `app/template.tsx` | Framer Motion fade + slide-up on every navigation. |
| Toasts | Sonner, configured in `Providers.tsx` | Buy / share / error feedback. |
| Live prices | `hooks/useLivePrices.ts` | Polls `/api/markets/[slug]` every 8–10s. Swap for WS later. |
| Animated hero | `components/HeroCard.tsx` | Eclipse drift, atmospheric haze, corona pulse, twinkling stars. |

## Routes

- `/` — landing
- `/dashboard` — hero, trending events (live), active event, "How it works" with leverage panel
- `/explore` — sortable list of top markets by 24h volume
- `/market/[slug]` — full market page with chart, trade box, key stats
- `/bets` — wallet-gated bets view (currently a stub when connected)
- `/portfolio` — wallet-gated portfolio view (stub)

## Next steps

- Replace polling with the Polymarket CLOB WebSocket at `wss://ws-subscriptions-clob.polymarket.com/ws/market` (subscribe by `clobTokenIds`).
- Hook `/bets` and `/portfolio` to on-chain positions via the CLOB data API (`/data/positions?user=...`).
- Wire `TradeBox.placeOrder` to the actual Polymarket CLOB order placement flow (requires API key + signing).
- Add SIWE auth on top of wallet connect if you need a session for non-trade actions (saved markets, alerts, etc).
