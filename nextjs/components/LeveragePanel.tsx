"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import type { PolyMarket } from "@/lib/polymarket";

const STAKE_PRESETS = [100, 500, 1000, 5000];

function fmt(n: number) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function LeveragePanel({ events }: { events: PolyMarket[] }) {
  // Fallback for empty API: a single placeholder so the panel still works.
  const safeEvents: PolyMarket[] = events.length
    ? events
    : [{
        id: "placeholder",
        slug: "placeholder",
        question: "Market data unavailable",
        description: "",
        outcomes: ["Yes", "No"],
        outcomePrices: [0.5, 0.5],
        clobTokenIds: [],
        volume: 0,
        volume24h: 0,
        liquidity: 0,
        endDate: "",
        active: false,
        closed: false,
        image: "",
        icon: "",
        category: "MARKETS",
        tags: [],
      }];

  const [event, setEvent] = useState<PolyMarket>(safeEvents[0]);
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [stake, setStake] = useState(500);
  const [lev, setLev] = useState(2);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const { isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);

  const yesPrice = event.outcomePrices[0] ?? 0.5;
  const noPrice  = event.outcomePrices[1] ?? 0.5;
  const price = side === "yes" ? yesPrice : noPrice;
  const position = stake * lev;
  const shares = price > 0 ? position / price : 0;
  const profit = shares * (1 - price);
  const fill = ((lev - 1) / 9) * 100;

  const submit = () => {
    if (!isConnected) {
      toast.message("Connect a wallet to open positions");
      openConnectModal?.();
      return;
    }
    toast.success(`${lev.toFixed(1)}× ${side.toUpperCase()} position queued`, {
      description: `${fmt(stake)} stake on ${event.question.slice(0, 50)}…`,
    });
  };

  return (
    <div className="mt-[18px] border border-line rounded-xl px-4 md:px-5 py-[18px] bg-white/[0.015]">
      <div className="flex items-center gap-3 mb-1">
        <div className="shrink-0 w-9 h-9 rounded-[9px] border border-line-2 grid place-items-center bg-surface-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M13 2 4 14h7l-1 8 9-12h-7z" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex items-center gap-2.5 flex-1">
          <span className="text-[15px] font-medium text-white">Trade with leverage</span>
          <span className="inline-flex items-center border border-line-2 rounded-full px-2 py-[2px] text-[10.5px] tracking-[0.08em] uppercase text-white/85">
            New · Up to 10×
          </span>
        </div>
        <div className="flex gap-1 bg-surface-2 border border-line rounded-lg p-[3px]" role="group" aria-label="Side">
          <button onClick={() => setSide("yes")}
            className={`px-3.5 py-1.5 rounded-md text-[12px] font-medium transition-colors ${side === "yes" ? "bg-white/[0.08] text-white" : "text-muted"}`}>
            Yes · {Math.round(yesPrice * 100)}%
          </button>
          <button onClick={() => setSide("no")}
            className={`px-3.5 py-1.5 rounded-md text-[12px] font-medium transition-colors ${side === "no" ? "bg-white/[0.08] text-white" : "text-muted"}`}>
            No · {Math.round(noPrice * 100)}%
          </button>
        </div>
      </div>

      <div ref={barRef} className="relative my-2 mb-3.5 flex items-center gap-3 bg-surface-2 border border-line rounded-[10px] px-3.5 py-2.5">
        <span className="inline-flex items-center border border-line-2 rounded-full px-2 py-[3px] text-[10.5px] tracking-[0.14em] uppercase text-muted">
          {event.category}
        </span>
        <span className="flex-1 min-w-0 text-[13.5px] font-medium text-white whitespace-nowrap overflow-hidden text-ellipsis">
          {event.question}
        </span>
        <button onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
          className="inline-flex items-center gap-1.5 border border-line-2 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-white/85 hover:bg-white/[0.06] transition-colors">
          Change
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={`transition-transform ${open ? "rotate-180" : ""}`}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        {open && (
          <div role="listbox"
            className="absolute top-full right-0 mt-1.5 w-[440px] max-w-full bg-[#0e0e10] border border-line-2 rounded-xl p-1.5 z-20 shadow-[0_18px_50px_rgba(0,0,0,0.55)] max-h-[420px] overflow-auto">
            {safeEvents.map((e) => (
              <div key={e.id}
                onClick={() => { setEvent(e); setOpen(false); }}
                className={`grid grid-cols-[1fr_auto] gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-white/5 ${e.id === event.id ? "bg-white/[0.07]" : ""}`}>
                <div className="min-w-0">
                  <div className="text-[10px] tracking-[0.14em] uppercase text-muted mb-[3px]">{e.category}</div>
                  <div className="text-[13px] font-medium leading-[1.3] truncate">{e.question}</div>
                </div>
                <div className="flex gap-1.5 text-[11.5px] tabular-nums self-center">
                  <span className="border border-line rounded-md px-2 py-1 text-success">Yes {Math.round((e.outcomePrices[0] ?? 0) * 100)}%</span>
                  <span className="border border-line rounded-md px-2 py-1 text-danger">No {Math.round((e.outcomePrices[1] ?? 0) * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-muted text-[12.5px] leading-[1.5] mt-1 mb-4">
        Amplify your conviction. Set your stake, slide to choose a multiplier, and your potential payout updates live based on the current market price.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-3.5 items-stretch">
        <div className="bg-surface-2 border border-line rounded-[10px] px-3.5 py-3 flex flex-col gap-1.5">
          <div className="text-[11px] uppercase tracking-[0.14em] text-muted">Stake</div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted text-[13px] font-medium">$</span>
            <input type="number" min={1} step={1} value={stake}
              onChange={(e) => setStake(Math.max(0, parseFloat(e.target.value) || 0))}
              className="flex-1 min-w-0 bg-transparent border-0 outline-none text-white text-[22px] font-medium -tracking-[0.01em] p-0" />
            <span className="text-muted text-[13px] font-medium">USDT</span>
          </div>
          <div className="flex gap-1.5 mt-1">
            {STAKE_PRESETS.map((p) => (
              <button key={p} onClick={() => setStake(p)}
                className="flex-1 border border-line rounded-md py-1 text-[11px] text-white/70 hover:bg-white/5 hover:text-white transition-colors">
                {p >= 1000 ? `$${p / 1000}K` : `$${p}`}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface-2 border border-line rounded-[10px] px-3.5 py-3 flex flex-col gap-1.5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-muted">Leverage</div>
              <div className="text-[22px] font-medium -tracking-[0.01em] leading-tight">
                {lev.toFixed(1)}×<small className="text-muted text-[12px] font-normal ml-1">multiplier</small>
              </div>
            </div>
            <div className="text-[12px] text-muted text-right">
              Position size<br /><b className="text-white font-medium">{fmt(position)}</b>
            </div>
          </div>
          <input type="range" min={1} max={10} step={0.1} value={lev}
            onChange={(e) => setLev(parseFloat(e.target.value))}
            className="lev-slider mt-3 mb-1.5"
            style={{ ["--lev-fill" as string]: `${fill}%` }} />
          <div className="flex justify-between text-[10.5px] text-muted-2">
            <span>1×</span><span>2×</span><span>3×</span><span>5×</span><span>7×</span><span>10×</span>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-0.5">
          <div className="border border-line rounded-[10px] px-3.5 py-3">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted mb-1.5">Potential profit</div>
            <div className="text-[22px] font-medium -tracking-[0.01em] tabular-nums text-success">+{fmt(profit)}</div>
            <div className="text-[11.5px] text-muted mt-1">If {side === "yes" ? "Yes" : "No"} resolves at $1.00</div>
          </div>
          <div className="border border-line rounded-[10px] px-3.5 py-3">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted mb-1.5">Max loss</div>
            <div className="text-[22px] font-medium -tracking-[0.01em] tabular-nums text-danger">−{fmt(stake)}</div>
            <div className="text-[11.5px] text-muted mt-1">Capped at your stake</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3.5 gap-4">
        <div className="text-[11.5px] text-muted-2 flex-1">
          Higher reward, higher risk. Positions can be liquidated before settlement.
        </div>
        <button onClick={submit}
          className="bg-white text-black rounded-lg px-[18px] py-2.5 text-[13px] font-medium inline-flex items-center gap-2.5 hover:bg-neutral-100 hover:-translate-y-px transition-all">
          Open leveraged position
          <svg width="14" height="12" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M0 7h20M14 1l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
