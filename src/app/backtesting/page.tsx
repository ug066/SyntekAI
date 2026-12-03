import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Backtesting Of Strategies | Test On Market History",
  description:
    "Run any trading strategy against years of historical market data with Syntek AI backtesting. See win rate, drawdown, and profit factor before you risk real money.",
  keywords: [
    "backtesting strategies",
    "strategy backtesting",
    "backtest trading strategy",
    "historical market data testing",
    "Syntek AI",
    "trading strategy testing",
  ],
  alternates: { canonical: "https://syntekai.com/backtesting" },
};

const curve =
  "M0 190 C 40 188, 60 178, 90 176 C 120 174, 140 168, 170 170 C 200 172, 220 150, 250 148 C 280 146, 300 130, 330 134 C 360 138, 380 116, 410 110 C 440 104, 470 90, 500 78";

function EquityVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Backtest Report</span>
        </div>
        <span className="rounded-full bg-signal/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-signal">
          5 Year Test
        </span>
      </div>
      <svg viewBox="0 0 500 200" className="mt-5 w-full">
        <defs>
          <linearGradient id="eqArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ec0b3" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7ec0b3" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 90, 140].map((yy) => (
          <line key={yy} x1="0" y1={yy} x2="500" y2={yy} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        ))}
        <path d={`${curve} L 500 200 L 0 200 Z`} fill="url(#eqArea)" />
        <path d={curve} fill="none" stroke="#7ec0b3" strokeWidth="2.5" strokeLinecap="round" className="animate-draw" />
        <circle cx="500" cy="78" r="5" fill="#7ec0b3" className="animate-pulse-soft" />
        <rect x="150" y="120" width="70" height="55" rx="8" fill="#f87171" fillOpacity="0.12" />
        <text x="185" y="138" fill="#f87171" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="inherit">
          Drawdown
        </text>
        <text x="185" y="152" fill="#f87171" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="inherit">
          -12%
        </text>
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Win Rate</p>
          <p className="mt-1 text-sm font-bold text-white">54%</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Profit Factor</p>
          <p className="mt-1 text-sm font-bold text-signal">1.8</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Trades</p>
          <p className="mt-1 text-sm font-bold text-white">412</p>
        </div>
      </div>
      <p className="mt-5 rounded-2xl bg-white/5 px-5 py-3.5 text-[11px] leading-relaxed text-white/45">
        Sample report for illustration. Past performance never guarantees future results.
      </p>
    </div>
  );
}

const whatItShows = [
  "Win rate: how often the strategy would have won",
  "Max drawdown: the worst losing stretch it went through",
  "Profit factor: how winnings compare to losses",
  "Average trade: the typical result per setup",
];

const steps = [
  {
    n: "01",
    title: "Choose A Strategy",
    text: "Use one you built in the strategy builder or pick a saved one.",
  },
  {
    n: "02",
    title: "Pick A Market And Period",
    text: "Test across years of history, not just one lucky month.",
  },
  {
    n: "03",
    title: "Run The Test",
    text: "The backtester replays your rules against historical data, trade by trade.",
  },
  {
    n: "04",
    title: "Read The Report",
    text: "Get a clear breakdown of wins, losses, drawdowns, and the tough stretches.",
  },
];

const benefits = [
  {
    title: "Learn From Years, Not Weeks",
    text: "One backtest covers more market history than you could ever trade live. That's real experience, compressed.",
  },
  {
    title: "Compare Versions Fairly",
    text: "Change one rule, rerun the test, and see what actually improved. No more guessing what helped.",
  },
  {
    title: "Avoid The Obvious Traps",
    text: "Spot strategies that only worked in one lucky stretch before they cost you real money.",
  },
  {
    title: "Beware Overfitting",
    text: "A strategy that fits old data too perfectly often fails on new data. We flag it, you decide.",
  },
];

const faqs = [
  {
    q: "Does Backtesting Guarantee Future Results?",
    a: "No. Past performance never guarantees future results. Backtesting shows what happened, not what will happen. It's a filter, not a crystal ball.",
  },
  {
    q: "How Far Back Can I Test?",
    a: "Years of historical data on popular markets, with more coverage being added over time.",
  },
  {
    q: "Do I Need Coding Skills To Backtest?",
    a: "No. You can backtest any strategy built with the visual strategy builder in a few clicks.",
  },
];

export default function BacktestingPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 07"
        title="Backtesting Of Strategies"
        sub="Run any strategy against years of historical data and see how it would have performed. Fix the flaws on paper before they cost you real money."
        ctaText="Test Your First Strategy"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<EquityVisual />}
      />
      <ToolsStrip active="/backtesting" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What It Shows You
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your Strategy's Report Card
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Every strategy looks good in your head. Backtesting shows how it actually behaves across years of
              market history, including the ugly stretches.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-6">
              {whatItShows.map((item) => (
                <li key={item} className="flex items-start gap-4 border-t border-brand-900/10 pt-6 first:border-t-0 first:pt-0">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-600/10 text-brand-600">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-brand-900/75 sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-950 py-24 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-signal">
                <span className="h-px w-8 bg-signal" />
                How It Works
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                From Idea To Full History Report
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 110}>
                <div className="text-center">
                  <span className="text-5xl font-extrabold leading-none text-outline-signal">{s.n}</span>
                  <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[240px] text-sm leading-relaxed text-white/55">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                Why It Matters
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                What Testing On History Gives You
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 90}>
                <div className="flex items-start gap-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{b.title}</h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-brand-900/65 sm:text-base">{b.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-14 border-t border-brand-900/10 pt-8">
              <Link href="/ai-market-analysis" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Back to the start: AI Market Analysis
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                Quick Answers
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Backtesting Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Test It On History Before You Trade It Live"
        sub="Open your free Syntek AI account and give your strategy the report card it deserves."
        ctaText="Test Your First Strategy"
        note="Backtesting shows past behavior, not future results. Trading involves substantial risk."
      />
    </>
  );
}
