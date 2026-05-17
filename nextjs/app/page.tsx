import Link from "next/link";
import { getTrendingMarkets } from "@/lib/polymarket";
import { LiveTicker } from "@/components/LiveTicker";

export const revalidate = 60;

export default async function LandingPage() {
  const markets = (await getTrendingMarkets(20)).slice(0, 12);

  return (
    <main className="min-h-screen bg-bg text-white overflow-x-hidden">
      {/* Header */}
      <header className="max-w-[1280px] mx-auto px-5 md:px-14 pt-6 md:pt-7 pb-3 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden md:flex gap-8 lg:gap-12 text-[12px] font-medium tracking-[0.18em]">
          <Link href="/dashboard" className="text-white/90 hover:text-white">DASHBOARD</Link>
          <Link href="/explore"  className="text-white/90 hover:text-white">MARKETS</Link>
          <Link href="/about"    className="text-white/90 hover:text-white">HOW IT WORKS</Link>
          <Link href="/referral" className="text-white/90 hover:text-white">REFER</Link>
        </nav>
        <Link
          href="/dashboard"
          className="border border-white/85 px-4 md:px-6 py-2.5 md:py-3 text-[11px] md:text-[12px] font-medium tracking-[0.22em] hover:bg-white hover:text-black transition-colors shrink-0"
        >
          SIGN IN
        </Link>
      </header>

      {/* Live ticker */}
      <LiveTicker markets={markets} />

      {/* Hero */}
      <section className="relative max-w-[1280px] mx-auto px-5 md:px-14 pt-10 md:pt-20 pb-16 md:pb-24 overflow-hidden">
        {/* Image — hidden under md, fades into background on md+ */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-[-200px] w-[1000px] z-0 pointer-events-none hero-bleed animate-hero-drift"
          style={{
            backgroundImage: "url('/assets/eclipse-hero.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Mobile-only smaller eclipse, blended */}
        <div
          aria-hidden="true"
          className="md:hidden absolute -top-6 -right-24 w-[480px] h-[480px] z-0 pointer-events-none opacity-50"
          style={{
            backgroundImage: "url('/assets/eclipse-hero.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 30%, rgba(0,0,0,0) 70%)",
            maskImage: "radial-gradient(circle at 50% 50%, #000 30%, rgba(0,0,0,0) 70%)",
          }}
        />

        <div className="relative z-[1] max-w-[640px]">
          <span className="inline-block text-[10.5px] md:text-[11px] tracking-[0.22em] uppercase text-success border border-success/40 rounded-full px-3 py-1 mb-5 md:mb-6">
            Now live · Real markets
          </span>
          <h1 className="text-[40px] md:text-[64px] lg:text-[80px] leading-[1.02] font-normal uppercase">
            Bet on<br />the events.<br />Shape the<br />future.
          </h1>
          <p className="text-white/60 text-[14px] md:text-[15px] leading-[1.7] max-w-[420px] mt-6 md:mt-8 mb-8 md:mb-10 font-light">
            <span className="block">A prediction market platform for real-world events.</span>
            <span className="block">Live prices · 10× leverage · pay in USDT.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-between sm:justify-start sm:gap-10 bg-white text-black px-6 md:px-8 py-4 md:py-5 text-[12px] md:text-[13px] tracking-[0.22em] font-medium rounded hover:bg-neutral-100 hover:-translate-y-px transition-all"
            >
              GET STARTED
              <Arrow />
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center justify-between sm:justify-start sm:gap-10 border border-white/30 px-6 md:px-8 py-4 md:py-5 text-[12px] md:text-[13px] tracking-[0.22em] font-medium rounded hover:bg-white/[0.04] transition-colors"
            >
              EXPLORE MARKETS
            </Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-14 py-12 md:py-16 border-t border-line">
        <h2 className="text-center uppercase tracking-[0.32em] text-[12px] md:text-[13px] font-medium text-white/85 mb-10 md:mb-12">
          Why Eclipse
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <Feature title="Live data, real markets" desc="Quotes, volumes and order books stream in real time. No simulations." />
          <Feature title="Up to 10× leverage" desc="Amplify your conviction with leveraged positions. Liquidation triggers protect downside." />
          <Feature title="USDT-only, transparent" desc="Pay and earn in USDT. Fair odds, fair settlement, fair fees." />
        </div>
      </section>

      {/* How */}
      <section id="how" className="max-w-[1280px] mx-auto px-5 md:px-14 py-12 md:py-16 border-t border-line">
        <h2 className="text-center uppercase tracking-[0.32em] text-[12px] md:text-[13px] font-medium text-white/85 mb-12 md:mb-16">
          How it works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          <Step num="01" title="Choose an event" desc="Real-world events. Politics, economy, sports, tech." />
          <Step num="02" title="Make a prediction" desc="Place your bet on the outcome — Yes or No." />
          <Step num="03" title="Earn rewards" desc="If you're right, you win in USDT. If not, you learn." />
        </div>
        <div className="text-center mt-10 md:mt-12">
          <Link href="/about" className="text-muted text-[13px] hover:text-white inline-flex items-center gap-2">
            Read the full guide
            <Arrow small />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-14 py-12 md:py-16">
        <div className="border border-line rounded-2xl p-5 md:p-7 flex flex-col md:flex-row items-center gap-5 md:gap-7">
          <div
            aria-hidden="true"
            className="w-[100px] h-[100px] md:w-[124px] md:h-[124px] rounded-xl bg-cover bg-center shrink-0"
            style={{ backgroundImage: "url('/assets/eclipse-mini.jpg')" }}
          />
          <div className="flex-1 uppercase text-[18px] md:text-[22px] leading-snug tracking-wide text-center md:text-left">
            <span className="block">The future is unpredictable.</span>
            <span className="block text-white/85">But you can bet on it.</span>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-6 md:gap-9 bg-white text-black px-6 md:px-7 py-4 md:py-[18px] text-[11px] md:text-[12px] font-medium tracking-[0.22em] rounded hover:bg-neutral-100 transition-colors"
          >
            JOIN ECLIPSE
            <Arrow />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-[1280px] mx-auto px-5 md:px-14 py-6 md:py-8 border-t border-line">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.22em] text-white/70 uppercase">
          <div>© 2026 ECLIPSE</div>
          <div className="flex flex-wrap justify-center gap-5 md:gap-8">
            <Link href="/about"    className="hover:text-white">How it works</Link>
            <Link href="/referral" className="hover:text-white">Refer</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Privacy</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3.5 font-medium tracking-[0.32em] text-[13px] md:text-[14px]">
      <span className="relative inline-block w-6 h-6 md:w-7 md:h-7 rounded-full border border-white/85 overflow-hidden logo-glyph" aria-hidden="true" />
      ECLIPSE
    </Link>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h3 className="uppercase tracking-[0.22em] font-medium text-[13px] md:text-[14px] mb-3">{title}</h3>
      <p className="text-white/55 text-[14px] leading-[1.65] font-light max-w-[300px]">{desc}</p>
    </div>
  );
}

function Step({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="text-center">
      <div className="text-[72px] md:text-[88px] font-light text-white/30 leading-none">{num}</div>
      <div className="w-7 h-px bg-white/55 mx-auto my-4 md:my-6" />
      <h3 className="uppercase tracking-[0.22em] font-medium text-[13px] md:text-[14px] mb-3">{title}</h3>
      <p className="text-white/55 text-[14px] leading-[1.65] font-light max-w-[260px] mx-auto">{desc}</p>
    </div>
  );
}

function Arrow({ small }: { small?: boolean }) {
  return (
    <svg width={small ? 16 : 22} height={small ? 12 : 14} viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth={1.4}>
      <path d="M0 7h20M14 1l6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}
