"use client";

import Link from "next/link";
import { useAccount, useDisconnect } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { toast } from "sonner";
import { fmtVolume, type PolyMarket } from "@/lib/polymarket";

export function RightRail({ markets }: { markets: PolyMarket[] }) {
  const { isConnected, address } = useAccount();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();

  return (
    <>
      <RailCard>
        <h3 className="text-[14px] font-medium mb-2 mt-0">Your Balance</h3>
        <div className="text-[26px] font-medium -tracking-[0.01em] flex items-baseline gap-1.5">
          0
          <small className="text-[11px] text-muted font-medium">USD</small>
        </div>
        <div className="text-muted text-[12px] mt-0.5">
          {isConnected ? `${address?.slice(0, 6)}…${address?.slice(-4)}` : "Connect a wallet to deposit"}
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3.5">
          <button
            onClick={() => isConnected ? toast.info("Deposit flow coming soon") : openConnectModal?.()}
            className="inline-flex items-center justify-between bg-white text-black rounded-lg px-3 py-2.5 text-[13px] font-medium hover:bg-neutral-100 transition-colors"
          >
            {isConnected ? "Deposit" : "Connect"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M12 4v14M6 12l6 6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => isConnected ? disconnect() : toast.info("Nothing to withdraw")}
            className="inline-flex items-center justify-between bg-surface-2 text-white border border-line rounded-lg px-3 py-2.5 text-[13px] font-medium hover:bg-white/[0.06] transition-colors"
          >
            {isConnected ? "Disconnect" : "Withdraw"}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M12 20V6M6 12l6-6 6 6" />
            </svg>
          </button>
        </div>
      </RailCard>

      <RailCard>
        <h3 className="text-[14px] font-medium mb-2 mt-0">Portfolio Value</h3>
        <div className="text-[26px] font-medium -tracking-[0.01em] my-1.5">$0</div>
        <div className="text-success text-[12px]">+0% (24h)</div>
      </RailCard>

      <RailCard>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[14px] font-medium m-0">Top Markets</h3>
          <Link href="/explore" className="text-muted text-[12px] hover:text-white">View all</Link>
        </div>
        <div className="flex flex-col gap-3">
          {markets.map((m) => (
            <Link
              key={m.id}
              href={`/market/${m.slug}`}
              className="grid grid-cols-[auto_1fr_auto] gap-2.5 items-center hover:bg-white/[0.02] -mx-1.5 px-1.5 py-1 rounded transition-colors"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
              <div className="min-w-0">
                <div className="text-[13px] font-medium leading-[1.35] truncate">{m.question}</div>
                <div className="text-[12px] text-muted mt-0.5">Yes {Math.round((m.outcomePrices[0] ?? 0) * 100)}%</div>
              </div>
              <div className="text-right">
                <div className="text-[13px] font-medium tabular-nums">{fmtVolume(m.volume24h)}</div>
                <div className="text-[12px] text-muted">24h</div>
              </div>
            </Link>
          ))}
        </div>
      </RailCard>
    </>
  );
}

function RailCard({ children }: { children: React.ReactNode }) {
  return <div className="bg-surface border border-line rounded-[14px] px-[18px] py-[18px]">{children}</div>;
}
