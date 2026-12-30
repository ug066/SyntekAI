import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import IsoBoard from "@/components/IsoBoard";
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
  alternates: { canonical: "https://official-syntekai.com/strategy-builder" },
};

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
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <IsoBoard
            eager
            size="lg"
            title="IF"
            sub="RULES"
            nodes={[
          { label: "Entry Rule" },
          { label: "Exit Rule" },
          { label: "Stop Level" },
          { label: "Take Profit" },
          { label: "Position Size" },
          { label: "Code", value: "None" },
            ]}
          />
        }
      />
      <ToolsStrip active="/strategy-builder" />

      <section className="border-t border-white/10 bg-black py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-signal">
              <span className="h-px w-8 bg-brand-600" />
              What It Does
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Your Idea, Turned Into Clear Rules
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              Most traders have ideas, not plans. The strategy builder turns your idea into a plan you can test,
              improve, and follow.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-6">
              {whatItDoes.map((item) => (
                <li key={item} className="flex items-start gap-4 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-600 bg-brand-600/15 text-white">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-white/70 sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black py-24 lg:py-28">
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

      <section className="border-t border-white/10 bg-black py-24 text-white lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-signal">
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
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{b.title}</h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">{b.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-14 border-t border-white/10 pt-8">
              <Link href="/risk-management" className="group inline-flex items-center gap-3 text-sm font-bold text-signal transition-colors hover:text-white">
                Next tool: Risk Management
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink py-24 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-signal">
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
