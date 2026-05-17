import Link from "next/link";
import type { PolyMarket } from "@/lib/polymarket";
import { LeveragePanel } from "./LeveragePanel";

const STEPS = [
  { num: 1, title: "Choose an event", desc: "Browse real-world events and markets." },
  { num: 2, title: "Make a prediction", desc: "Buy shares in Yes or No outcomes." },
  { num: 3, title: "Earn rewards", desc: "If you're right, you earn. If not, you learn." },
];

export function HowItWorks({ events }: { events: PolyMarket[] }) {
  return (
    <section className="bg-surface border border-line rounded-[14px] px-4 md:px-6 py-[18px] pb-[22px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5 text-[16px] font-medium">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
          </svg>
          How it works
        </div>
        <Link href="#" className="text-muted text-[13px] inline-flex items-center gap-2 hover:text-white transition-colors">
          Learn more
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_24px_1fr_24px_1fr] items-start gap-3">
        <Step {...STEPS[0]} />
        <StepArrow />
        <Step {...STEPS[1]} />
        <StepArrow />
        <Step {...STEPS[2]} />
      </div>

      <LeveragePanel events={events} />
    </section>
  );
}

function Step({ num, title, desc }: { num: number; title: string; desc: string }) {
  return (
    <div className="flex gap-3.5 items-start">
      <div className="w-[30px] h-[30px] rounded-full border border-line-2 grid place-items-center text-[13px] shrink-0 text-white/85">{num}</div>
      <div>
        <h4 className="text-[14px] font-medium mt-1 mb-1">{title}</h4>
        <p className="text-muted text-[13px] leading-[1.45] m-0">{desc}</p>
      </div>
    </div>
  );
}

function StepArrow() {
  return (
    <div className="hidden md:block text-muted self-center mt-1.5">
      <svg width="20" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth={1.4}>
        <path d="M0 7h20M14 1l6 6-6 6" />
      </svg>
    </div>
  );
}
