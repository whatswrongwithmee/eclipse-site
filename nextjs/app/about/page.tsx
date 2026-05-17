import Link from "next/link";
import { DashboardShell } from "@/components/DashboardShell";

export const metadata = {
  title: "How Eclipse works — Eclipse",
  description: "Prediction markets, leverage, settlement, and the math under it all.",
};

export default function AboutPage() {
  return (
    <DashboardShell>
      <header className="max-w-[860px]">
        <div className="text-muted text-[12px] tracking-[0.14em] uppercase mb-2">Guide</div>
        <h1 className="text-[36px] md:text-[44px] font-normal -tracking-[0.01em] leading-[1.08]">
          How prediction markets actually work
        </h1>
        <p className="text-muted text-[15px] mt-4 leading-[1.65]">
          A prediction market lets you bet on whether something will happen. The market price is the crowd&apos;s best guess of how likely it is.&apos;s real liquidity.
        </p>
      </header>

      <Section title="01 · Price = probability">
        <p>
          Every market has two outcomes: Yes and No. A share of either pays out <b>$1</b> when the market resolves. The current price you pay for that share — say <b>$0.79</b> — is the market&apos;s estimate that the outcome will happen, in this case <b>79%</b>.
        </p>
        <p>
          That&apos;s why on Eclipse you can flip between &quot;79¢&quot; and &quot;79%&quot; — they&apos;re the same number written two ways.
        </p>
        <Highlight>
          <Field label="Buy Yes at" value="$0.79" />
          <Field label="Resolves Yes" value="$1.00 per share" up />
          <Field label="Resolves No"  value="$0.00 per share" down />
        </Highlight>
      </Section>

      <Section title="02 · Profit math">
        <p>
          If you put $500 on Yes at $0.79, you receive <b>~632.91 shares</b>. If Yes wins, those shares pay $1 each — you walk away with <b>$632.91</b>, so your profit is <b>$132.91</b>. If Yes loses, the shares pay $0 and you lose the full $500.
        </p>
        <p>
          Higher prices = lower upside per dollar (you&apos;re betting on the favorite). Lower prices = bigger upside, with the trade-off that the market thinks it&apos;s unlikely.
        </p>
      </Section>

      <Section title="03 · Leverage (up to 10×)">
        <p>
          On Eclipse you can amplify a position with leverage. Picking 5× means your $500 stake controls a $2,500 position. Profit and risk both scale linearly with the multiplier.
        </p>
        <p>
          To protect downside, leveraged positions can be liquidated before settlement if the price moves far enough against you. Your maximum loss is always capped at your stake.
        </p>
      </Section>

      <Section title="04 · Where the data comes from">
        <p>
          Markets, prices, volumes and order books on Eclipse stream from a real-time prediction-market data layer. We don&apos;t simulate liquidity — what you see is what traders are quoting right now.aders are quoting right now.
        </p>
      </Section>

      <Section title="05 · USDT, settlement, fees">
        <p>
          Eclipse settles in <b>USDT</b>. Fees are baked into the spread you see — no extra trading fee on top. Withdrawals are 1:1 on-chain.
        </p>
        <p>
          When a market resolves, winning shares automatically pay out into your USDT balance. Losing shares expire worthless. No human is in the middle.
        </p>
      </Section>

      <Section title="06 · Reading a market">
        <p className="mb-4">A quick tour of the elements you&apos;ll see across the app:</p>
        <ul className="space-y-3">
          <BulletItem term="Yes / No %">
            Probability the market gives each outcome. They sum to ~100%.
          </BulletItem>
          <BulletItem term="24h Vol">
            How much was traded in this market over the last 24 hours.
          </BulletItem>
          <BulletItem term="Order book">
            Top 6 buy and sell orders. Size bars show relative depth at each price.
          </BulletItem>
          <BulletItem term="Recent trades">
            The latest sales — direction (Buy/Sell), side (Y/N), price, size.
          </BulletItem>
          <BulletItem term="Liquidation">
            For leveraged positions, the price at which the position is auto-closed.
          </BulletItem>
        </ul>
      </Section>

      <div className="bg-surface border border-line rounded-2xl p-6 md:p-8 mt-6 max-w-[860px]">
        <div className="text-[20px] font-medium mb-2">Ready to start?</div>
        <p className="text-muted text-[14px] mb-5 max-w-[520px]">
          Connect a wallet, fund with USDT, and place your first prediction.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard" className="bg-white text-black rounded-lg px-5 py-2.5 text-[13px] font-medium hover:bg-neutral-100 transition-colors">
            Open dashboard
          </Link>
          <Link href="/explore" className="border border-line bg-surface-2 rounded-lg px-5 py-2.5 text-[13px] font-medium hover:bg-white/[0.04] transition-colors">
            Browse markets
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="max-w-[860px] py-6 border-t border-line">
      <h2 className="text-[18px] font-medium mb-3 tracking-[0.04em]">{title}</h2>
      <div className="text-[14.5px] text-white/85 leading-[1.7] space-y-3 [&>p>b]:text-white [&>p>b]:font-medium">
        {children}
      </div>
    </section>
  );
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-2 mt-4 bg-surface-2 border border-line rounded-xl p-4">
      {children}
    </div>
  );
}
function Field({ label, value, up, down }: { label: string; value: string; up?: boolean; down?: boolean }) {
  return (
    <div>
      <div className="text-muted text-[10.5px] tracking-[0.14em] uppercase mb-1">{label}</div>
      <div className={`text-[15px] font-medium tabular-nums ${up ? "text-success" : down ? "text-danger" : ""}`}>{value}</div>
    </div>
  );
}
function BulletItem({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[140px_1fr] gap-3 text-[13.5px]">
      <div className="text-muted text-[11px] tracking-[0.14em] uppercase">{term}</div>
      <div className="text-white/85">{children}</div>
    </li>
  );
}
