"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useReferral } from "@/hooks/useReferral";
import { DashboardShell } from "@/components/DashboardShell";

const PAYOUTS = [
  { tier: "10 friends",  bonus: "10 USDT each + 1 month Pro" },
  { tier: "50 friends",  bonus: "50 USDT each + lifetime Pro" },
  { tier: "100 friends", bonus: "Custom payout · contact us" },
];

export default function ReferralPage() {
  const { myCode, referrer, accepted } = useReferral();
  const [origin, setOrigin] = useState<string>("");

  if (typeof window !== "undefined" && !origin) {
    setOrigin(window.location.origin);
  }

  const link = origin ? `${origin}/?ref=${myCode}` : "";

  return (
    <DashboardShell>
      <div className="mb-6">
        <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-1">Grow Eclipse</div>
        <h1 className="text-[28px] font-normal -tracking-[0.01em] leading-none">Refer friends · Earn USDT</h1>
        <p className="text-muted text-[14px] mt-2 max-w-[640px]">
          Share your personal link. We&apos;ll credit anyone who joins through it. Both of you get a sign-up bonus, and you earn USDT on their first deposit.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4">
        <section className="bg-surface border border-line rounded-[14px] p-6">
          <div className="text-muted text-[11px] tracking-[0.14em] uppercase mb-2">Your referral link</div>
          <div className="flex items-center gap-2 mb-5">
            <div className="flex-1 min-w-0 bg-surface-2 border border-line rounded-lg px-3.5 py-3 text-[13.5px] font-mono truncate">
              {link || "…"}
            </div>
            <button
              onClick={() => { navigator.clipboard?.writeText(link); toast.success("Link copied"); }}
              className="bg-white text-black rounded-lg px-4 py-3 text-[13px] font-medium hover:bg-neutral-100 transition-colors"
            >
              Copy
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            <ShareBtn href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I'm trading prediction markets on Eclipse — join with my link:")}&url=${encodeURIComponent(link)}`}>
              <SvgX /> X
            </ShareBtn>
            <ShareBtn href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("Trade prediction markets on Eclipse")}`}>
              <SvgTg /> Telegram
            </ShareBtn>
            <ShareBtn href={`https://wa.me/?text=${encodeURIComponent("Trade prediction markets on Eclipse — " + link)}`}>
              <SvgWa /> WhatsApp
            </ShareBtn>
          </div>

          <div className="border-t border-line pt-5">
            <div className="text-[14px] font-medium mb-3">Bonus tiers</div>
            <div className="flex flex-col divide-y divide-line">
              {PAYOUTS.map((t) => (
                <div key={t.tier} className="grid grid-cols-[1fr_auto] items-center py-3 text-[13px]">
                  <div className="font-medium">{t.tier}</div>
                  <div className="text-muted">{t.bonus}</div>
                </div>
              ))}
            </div>
            <div className="text-[11.5px] text-muted-2 mt-3">
              Per-referral USDT credit applies after the new user&apos;s first deposit clears. Sybil filters apply.
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <StatCard label="Friends invited" value={accepted.toString()} sub="Locally tracked on this device" />
          <StatCard label="Your referral code" value={myCode || "…"} sub="Auto-generated, stored in your browser" mono />
          <StatCard
            label="Invited by"
            value={referrer ? referrer : "—"}
            sub={referrer ? "We&apos;ll credit them on your first deposit." : "Visit a referral link to set this."}
            mono
          />
          <div className="bg-surface border border-line rounded-[14px] p-5">
            <div className="text-[14px] font-medium mb-2">How it works</div>
            <ol className="text-[12.5px] text-muted leading-[1.65] list-decimal pl-5 space-y-1">
              <li>Share your link with a friend.</li>
              <li>They sign up and make their first USDT deposit.</li>
              <li>Both of you get USDT credit on your trading balance.</li>
            </ol>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function ShareBtn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center gap-2 border border-line rounded-lg py-2.5 text-[12.5px] text-white/90 hover:bg-white/[0.04] transition-colors"
    >
      {children}
    </a>
  );
}

function StatCard({ label, value, sub, mono }: { label: string; value: string; sub: string; mono?: boolean }) {
  return (
    <div className="bg-surface border border-line rounded-[14px] p-5">
      <div className="text-muted text-[11px] tracking-[0.14em] uppercase mb-2">{label}</div>
      <div className={`text-[22px] font-medium -tracking-[0.01em] ${mono ? "font-mono" : ""}`}>{value}</div>
      <div className="text-[11.5px] text-muted mt-2">{sub}</div>
    </div>
  );
}

function SvgX()  { return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.5 8.575L23 22h-6.97l-5.45-6.78L4.244 22H1l8.04-9.18L1 2h7.14l4.93 6.18L18.244 2Zm-1.222 18h1.81L7.05 4H5.14l11.882 16Z"/></svg>; }
function SvgTg() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 3.5 1.5 11.2c-.9.4-.9 1.7.1 2l5 1.5 1.9 6.1c.2.6 1 .8 1.5.4l3-2.4 5.4 4c.7.5 1.7.1 1.9-.7l3.4-17c.2-1-.8-1.9-1.7-1.5z"/></svg>; }
function SvgWa() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.1.55 4.06 1.5 5.77L2 22l4.45-1.59a9.85 9.85 0 0 0 5.59 1.71c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13a8.21 8.21 0 0 1-4.17-1.13l-.3-.18-3.05 1.09 1.04-2.96-.2-.31a8.21 8.21 0 1 1 6.68 3.49z"/></svg>; }
