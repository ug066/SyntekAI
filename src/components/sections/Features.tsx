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

const tagColors: Record<string, string> = {
  Analysis: "bg-brand-600/10 text-brand-700",
  Practice: "bg-signal/25 text-brand-800",
  Planning: "bg-brand-600/10 text-brand-700",
  Signals: "bg-red-400/15 text-red-600",
  Testing: "bg-sky-400/15 text-sky-700",
};

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-24 text-brand-950 lg:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                The Toolkit
              </p>
              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
                Seven Tools That Work Together
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-brand-900/65 md:text-base">
              Every tool answers the same question: what is the market telling you, and what should you do about it?
            </p>
          </div>
        </Reveal>

        <div className="mt-16">
          {features.map((f, i) => (
            <Reveal key={f.n} delay={Math.min(i * 60, 240)}>
              <Link
                href={f.href}
                className={`group grid items-center gap-6 border-t border-brand-900/10 py-8 transition-all duration-300 hover:bg-brand-50 lg:grid-cols-[110px_1fr_auto] lg:gap-10 lg:px-6 lg:hover:px-8 ${
                  i === features.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="text-6xl font-extrabold leading-none text-outline-brand transition-colors duration-300 group-hover:text-brand-600 lg:text-7xl">
                  {f.n}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-brand-600 sm:text-2xl">
                      {f.title}
                    </h3>
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${tagColors[f.tag]}`}>
                      {f.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-brand-900/65 sm:text-base">{f.text}</p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-brand-900/15 text-brand-800 transition-all duration-300 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white lg:grid">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
