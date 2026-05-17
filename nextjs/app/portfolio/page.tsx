"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";

export default function PortfolioPage() {
  const { isConnected, address } = useAccount();
  const { openConnectModal } = useConnectModal();

  return (
    <DashboardShell>
      <header className="flex items-end justify-between">
        <div>
          <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-2">Account</div>
          <h1 className="text-[32px] font-normal -tracking-[0.01em] leading-none">Portfolio</h1>
          <p className="text-muted text-[14px] mt-2">Equity curve, allocation, recent activity.</p>
        </div>
        {isConnected ? (
          <span className="font-mono text-[13px] text-muted">{address?.slice(0, 6)}…{address?.slice(-4)}</span>
        ) : null}
      </header>

      {!isConnected ? (
        <div className="bg-surface border border-line rounded-[14px] p-16 text-center">
          <h2 className="text-[18px] font-medium mb-2">Connect to view your portfolio</h2>
          <p className="text-muted text-[14px] mb-6">Your equity and history live on-chain.</p>
          <button
            onClick={() => openConnectModal?.()}
            className="bg-white text-black rounded-lg px-5 py-2.5 text-[13px] font-medium hover:bg-neutral-100 transition-colors"
          >
            Connect Wallet
          </button>
        </div>
      ) : (
        <section className="bg-surface border border-line rounded-[14px] p-10 text-center">
          <h2 className="text-[18px] font-medium mb-2">Empty portfolio</h2>
          <p className="text-muted text-[14px]">
            Once you make trades on Eclipse they&apos;ll show up here. We&apos;ll wire this up to your on-chain positions next.
          </p>
        </section>
      )}
    </DashboardShell>
  );
}
