import Link from "next/link";
import { ArrowRight } from "./Arrow";

export function HeroCard() {
  return (
      <section className="relative isolate overflow-hidden bg-surface border border-line rounded-[14px] px-5 md:px-8 pt-6 md:pt-7 pb-7 md:pb-[30px] min-h-[220px] md:min-h-[260px]">
      {/* eclipse image */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[58%] h-full hero-mask animate-hero-drift pointer-events-none"
        style={{
          backgroundImage: "url('/assets/eclipse-dashboard.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* atmospheric haze drifting across */}
      <div
        aria-hidden="true"
        className="absolute -top-[20%] -right-[10%] w-[70%] h-[140%] pointer-events-none blur-2xl animate-hero-haze"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 50%, rgba(255,255,255,0.07), transparent 70%), radial-gradient(ellipse 50% 30% at 70% 30%, rgba(180,200,255,0.06), transparent 70%)",
        }}
      />
      {/* pulsing corona */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[18%] w-[300px] h-[300px] -mt-[150px] -mr-[150px] rounded-full pointer-events-none animate-hero-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.15), rgba(255,255,255,0) 65%)",
        }}
      />
      {/* twinkling stars (3 dots, randomized) */}
      <span aria-hidden="true" className="absolute top-[18%] right-[12%] w-1 h-1 rounded-full bg-white/80 animate-twinkle" />
      <span aria-hidden="true" className="absolute top-[64%] right-[42%] w-[3px] h-[3px] rounded-full bg-white/70 animate-twinkle" style={{ animationDelay: "1.5s" }} />
      <span aria-hidden="true" className="absolute top-[34%] right-[28%] w-[2px] h-[2px] rounded-full bg-white/60 animate-twinkle" style={{ animationDelay: "2.6s" }} />

      <div className="relative z-[1] max-w-full md:max-w-[50%]">
        <h1 className="text-[32px] leading-[1.18] font-normal -tracking-[0.01em] mb-[18px]">
          Bet on real-world events.
          <br />
          Own your perspective.
        </h1>
        <p className="text-muted text-[14px] leading-[1.55] mb-6">
          <span className="block">Eclipse is a prediction market platform.</span>
          <span className="block">Analyze. Predict. Profit.</span>
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-3.5 bg-white text-black px-[18px] py-3 rounded-lg text-[13.5px] font-medium hover:bg-neutral-100 hover:-translate-y-px transition-all"
        >
          Explore Events
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
