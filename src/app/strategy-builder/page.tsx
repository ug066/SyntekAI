import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Strategy Builder | Build Trading Strategies Without Code",
  description:
    "Build your own trading strategies without writing code. Define entry rules, exit rules, and risk limits in Syntek AI, then backtest the whole thing against history.",
  keywords: [
    "trading strategy builder",
    "build trading strategy",
    "no code strategy builder",
    "trading rules",
    "Syntek AI",
    "strategy backtesting",
  ],
  alternates: { canonical: "https://syntekai.com/strategy-builder" },
};

const nodes = [
  { title: "Entry Rule", desc: "When to open a position", tone: "border-signal/50 text-signal" },
  { title: "Risk Limit", desc: "How much to risk per trade", tone: "border-brand-300/60 text-brand-300" },
  { title: "Exit Rule", desc: "When to close, win or lose", tone: "border-brand-300/50 text-brand-300" },
  { title: "Backtest", desc: "Prove it on history", tone: "border-white/30 text-white" },
];

function FlowVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Strategy Builder</span>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
          No Code
        </span>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-4">
        {nodes.map((n, i) => (
          <div key={n.title} className={`animate-rise rounded-2xl border bg-white/[0.04] p-5 ${n.tone}`} style={{ animationDelay: `${250 + i * 160}ms` }}>
            <p className="text-sm font-bold">{n.title}</p>
            <p className="mt-1.5 text-xs text-white/50">{n.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 rounded-2xl bg-signal/10 px-5 py-4 text-xs leading-relaxed text-signal">
        Your rules, your risk, your plan. Test it on history before a single dollar is at stake.
      </p>
    </div>
  );
}

const whatItDoes = [
  "Pick entry conditions like trend direction, breakouts, or price levels",
  "Set exit rules for targets and stops that protect you",
  "Add risk limits like position size and max loss per trade",
  "Save and reuse your strategies across markets and timeframes",
];

const steps = [
  {
    n: "01",
    title: "Start With An Idea",
    text: "Maybe it's a breakout play or a trend follow. Any idea works as a starting point.",
  },
  {
    n: "02",
    title: "Add Your Rules",
    text: "Turn the idea into clear entry and exit rules using simple menus, not code.",
  },
  {
    n: "03",
    title: "Define Your Risk",
    text: "Set your position size and stop loss rules so every trade has a defined downside.",
  },
  {
    n: "04",
    title: "Test It On History",
    text: "Send your strategy to the backtester and see how it handled years of past markets.",
  },
];

const benefits = [
  {
    title: "Trade Your Plan, Not Your Mood",
    text: "A written strategy keeps you consistent when the market gets loud and your emotions get louder.",
  },
  {
    title: "No Code, No Problem",
    text: "If you can describe your idea in a sentence, you can build it. Menus and checkboxes do the rest.",
  },
  {
    title: "Iterate Fast",
    text: "Tweak one rule, rerun the backtest, and compare versions side by side. Improvement becomes measurable.",
  },
  {
    title: "Stay Consistent",
    text: "A saved strategy means the same rules every time, in every market, on good days and bad.",
  },
];

const faqs = [
  {
    q: "Do I Need Programming Skills?",
    a: "No. The strategy builder works with simple rules and menus. If you can explain your idea in plain words, you can build it.",
  },
  {
    q: "Can I Change A Strategy Later?",
    a: "Yes. Strategies are saved as versions, so you can tweak, compare, and revert whenever you like.",
  },
  {
    q: "Does The Builder Guarantee A Profitable Strategy?",
    a: "No tool can promise that. The builder helps you express and test your idea. Markets decide the rest.",
  },
];

export default function StrategyBuilderPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 04"
        title="Strategy Builder"
        sub="Build your own trading rules without writing a single line of code. Define entries, exits, and risk limits, then test the whole thing against history."
        ctaText="Build Your First Strategy"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<FlowVisual />}
      />
      <ToolsStrip active="/strategy-builder" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What It Does
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your Idea, Turned Into Clear Rules
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Most traders have ideas, not plans. The strategy builder turns your idea into a plan you can test,
              improve, and follow.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-6">
              {whatItDoes.map((item) => (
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
                From Idea To Tested Strategy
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
                What A Written Strategy Gives You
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
              <Link href="/risk-management" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: Risk Management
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
                Strategy Builder Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Turn Your Trading Idea Into A Real Plan"
        sub="Open your free Syntek AI account and build your first strategy in minutes."
        ctaText="Build Your First Strategy"
        note="Strategies describe rules, not outcomes. No strategy guarantees profits."
      />
    </>
  );
}
