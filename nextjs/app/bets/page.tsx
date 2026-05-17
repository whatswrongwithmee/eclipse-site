"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";

export default function MyBetsPage() {
  const { isConnected, address } = useAccount();
  const { openConnectModal } = useConnectModal();

  return (
    <DashboardShell>
      <header>
        <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-2">Activity</div>
        <h1 className="text-[32px] font-normal -tracking-[0.01em] leading-none">My bets</h1>
        <p className="text-muted text-[14px] mt-2">Open and settled positions, with live P&amp;L.</p>
      </header>

      {!isConnected ? (
        <div className="bg-surface border border-line rounded-[14px] p-16 text-center">
          <div className="w-12 h-12 mx-auto mb-5 rounded-full border border-line-2 grid place-items-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4}>
              <rect x="3" y="6" width="18" height="13" rx="2" />
              <path d="M16 11h2" />
            </svg>
          </div>
          <h2 className="text-[18px] font-medium mb-2">Connect a wallet</h2>
          <p className="text-muted text-[14px] mb-6 max-w-[420px] mx-auto">
            Your positions are tied to your wallet. Connect to see your open bets, P&amp;L and history.
          </p>
          <button
            onClick={() => openConnectModal?.()}
            className="bg-white text-black rounded-lg px-5 py-2.5 text-[13px] font-medium hover:bg-neutral-100 transition-colors"
          >
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="bg-surface border border-line rounded-[14px] p-10 text-center">
          <h2 className="text-[18px] font-medium mb-2">No positions yet</h2>
          <p className="text-muted text-[14px]">
            Connected as <span className="font-mono">{address?.slice(0, 6)}…{address?.slice(-4)}</span>.
            Trades placed on Eclipse will appear here.
          </p>
        </div>
      )}
    </DashboardShell>
  );
}
