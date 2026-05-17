"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { useLivePrices } from "@/hooks/useLivePrices";
import { useSettings, fmtCurrency } from "@/hooks/useSettings";
import type { PolyMarket } from "@/lib/polymarket";

const PRESETS = [50, 200, 1000];

export function TradeBox({ market }: { market: PolyMarket }) {
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState(100);
  const prices = useLivePrices(market.slug, market.outcomePrices, 8000);
  const yesPrice = prices[0] ?? 0.5;
  const noPrice  = prices[1] ?? 0.5;
  const price = side === "yes" ? yesPrice : noPrice;

  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const { settings } = useSettings();

  // Listen for Y / N keyboard shortcuts.
  useEffect(() => {
    const onSide = (e: Event) => {
      const v = (e as CustomEvent<{ value: string }>).detail?.value;
      if (v === "yes" || v === "no") setSide(v);
    };
    window.addEventListener("eclipse:set-side", onSide);
    return () => window.removeEventListener("eclipse:set-side", onSide);
  }, []);

  const shares = price > 0 ? amount / price : 0;
  const potential = shares; // payout per share at resolution = $1

  const placeOrder = () => {
    if (!isConnected) {
      toast.message("Connect a wallet to trade");
      openConnectModal?.();
      return;
    }
    toast.success(`Buy ${side === "yes" ? "Yes" : "No"} · ${fmtCurrency(amount)} queued`, {
      description: `~${shares.toFixed(2)} shares at ${(price * 100).toFixed(1)}% · slippage ${settings.slippage}%`,
    });
  };

  return (
    <aside className="bg-surface border border-line rounded-[14px] p-5 sticky top-4 self-start">
      <h3 className="text-[15px] font-medium mb-3">Place a trade</h3>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={() => setSide("yes")}
          className={`border rounded-lg py-3 text-[14px] font-medium transition-colors ${side === "yes" ? "border-success/60 bg-success/10 text-success" : "border-line text-white/85 hover:bg-white/[0.04]"}`}
        >
          Yes · {Math.round(yesPrice * 100)}%
        </button>
        <button
          onClick={() => setSide("no")}
          className={`border rounded-lg py-3 text-[14px] font-medium transition-colors ${side === "no" ? "border-danger/60 bg-danger/10 text-danger" : "border-line text-white/85 hover:bg-white/[0.04]"}`}
        >
          No · {Math.round(noPrice * 100)}%
        </button>
      </div>

      <div className="bg-surface-2 border border-line rounded-[10px] px-3.5 py-3 mb-3">
        <div className="text-[11px] uppercase tracking-[0.14em] text-muted mb-1">Amount</div>
        <div className="flex items-center gap-1.5">
          <span className="text-muted text-[13px] font-medium">$</span>
          <input
            type="number"
            min={1}
            step={1}
            value={amount}
            onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
            className="flex-1 min-w-0 bg-transparent border-0 outline-none text-white text-[24px] font-medium -tracking-[0.01em] p-0"
          />
          <span className="text-muted text-[13px] font-medium">USDT</span>
        </div>
        <div className="flex gap-1.5 mt-2">
          {PRESETS.map((p) => (
            <button key={p} onClick={() => setAmount(p)} className="flex-1 border border-line rounded-md py-1 text-[11px] text-white/70 hover:bg-white/5 hover:text-white transition-colors">
              ${p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <Stat label="Shares" value={shares.toFixed(2)} />
        <Stat label="Potential payout" value={"$" + potential.toFixed(2)} accent="text-success" />
      </div>

      <button
        onClick={placeOrder}
        className="w-full bg-white text-black rounded-lg py-3 text-[14px] font-medium hover:bg-neutral-100 transition-colors"
      >
        {isConnected ? `Buy ${side === "yes" ? "Yes" : "No"}` : "Connect & trade"}
      </button>

      {/* Share preview using the dynamic OG image */}
      <Link
        href={`/api/og?title=${encodeURIComponent(market.question)}&yes=${Math.round(yesPrice * 100)}&side=${side}&amount=${amount}&cat=${encodeURIComponent(market.category)}`}
        target="_blank"
        className="mt-2 w-full inline-flex items-center justify-center gap-2 border border-line rounded-md py-2 text-[12px] text-muted hover:text-white hover:bg-white/[0.04] transition-colors"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="m8 11 8-4M8 13l8 4"/></svg>
        Share my pick
      </Link>
      <div className="text-[11.5px] text-muted-2 text-center mt-2">Market price updates every ~8s</div>
    </aside>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="border border-line rounded-md px-3 py-2">
      <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className={`text-[16px] font-medium tabular-nums mt-0.5 ${accent ?? ""}`}>{value}</div>
    </div>
  );
}
