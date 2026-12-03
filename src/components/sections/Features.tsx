import Link from "next/link";
import Reveal from "@/components/Reveal";

const features = [
  {
    n: "01",
    tag: "Analysis",
    title: "AI Market Analysis",
    text: "Know what the market is doing before you act. Syntek AI reads market conditions, trend strength, and momentum, then explains it all in plain words.",
    href: "/ai-market-analysis",
  },
  {
    n: "02",
    tag: "Analysis",
    title: "AI Chart Analysis",
    text: "Price charts are noisy. Syntek AI spots patterns, trend shifts, and key levels on the chart and tells you what they mean.",
    href: "/ai-chart-analysis",
  },
  {
    n: "03",
    tag: "Practice",
    title: "Paper Trading Simulator",
    text: "Practice with virtual funds in realistic market conditions. Test every idea and make your beginner mistakes on fake money.",
    href: "/paper-trading-simulator",
  },
  {
    n: "04",
    tag: "Planning",
    title: "Strategy Builder",
    text: "Build your own entry, exit, and risk rules step by step. No code needed. Your strategy, your way.",
    href: "/strategy-builder",
  },
  {
    n: "05",
    tag: "Planning",
    title: "Risk Management",
    text: "Set position sizes and stop levels before you trade. Plan the downside first so one bad trade can't hurt your whole account.",
    href: "/risk-management",
  },
  {
    n: "06",
    tag: "Signals",
    title: "AI Trading Signals",
    text: "Get clear signal ideas with the reasoning attached. No crystal balls. Signals are ideas, not advice.",
    href: "/ai-trading-signals",
  },
  {
    n: "07",
    tag: "Testing",
    title: "Backtesting Of Strategies",
    text: "Run any strategy against years of past market data and see how it would have performed before you trade it live.",
    href: "/backtesting",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-signal">
                <span className="pad" />
                <span className="h-px w-8 bg-brand-600" />
                The Toolkit
              </p>
              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Seven Tools That Work Together
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Every tool answers the same question: what is the market telling you, and what should you do about it?
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.map((f, i) => (
            <Reveal
              key={f.n}
              delay={Math.min((i % 3) * 80, 240)}
              className={i === features.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}
            >
              <Link href={f.href} className="chip-card group flex h-full flex-col p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-brand-600 bg-brand-600/15 text-sm font-bold text-white transition-colors duration-300 group-hover:bg-brand-600">
                    {f.n}
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                    {f.tag}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{f.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal">
                    Explore
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
