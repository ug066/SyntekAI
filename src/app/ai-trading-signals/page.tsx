import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "AI Trading Signals | Ideas With Reasons, Not Promises",
  description:
    "Syntek AI trading signals give you clear trade ideas with the reasoning attached. Check the logic yourself and decide with your own judgment. Signals are not advice.",
  keywords: [
    "AI trading signals",
    "trading signals with reasons",
    "crypto signals",
    "stock signals",
    "Syntek AI",
    "trade ideas AI",
  ],
  alternates: { canonical: "https://syntekai.com/ai-trading-signals" },
};

const feed = [
  {
    pair: "BTC/USD",
    idea: "Potential long setup",
    reason: "Trend holding above support with rising volume.",
    tag: "Idea",
    tone: "border-l-signal text-signal",
    dot: "bg-signal",
  },
  {
    pair: "EUR/USD",
    idea: "Watch for breakout",
    reason: "Range tightening near resistance. Waiting for confirmation.",
    tag: "Watch",
    tone: "border-l-brand-300 text-brand-300",
    dot: "bg-brand-300",
  },
  {
    pair: "TSLA",
    idea: "Avoid chasing",
    reason: "Momentum fading after a sharp run. Chasing here is risky.",
    tag: "Caution",
    tone: "border-l-red-400 text-red-400",
    dot: "bg-red-400",
  },
];

function SignalFeedVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Signal Feed</span>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
          Sample
        </span>
      </div>
      <div className="mt-6 space-y-4">
        {feed.map((f, i) => (
          <div key={f.pair} className={`animate-rise rounded-r-2xl border-l-4 bg-white/[0.04] p-5 ${f.tone}`} style={{ animationDelay: `${250 + i * 180}ms` }}>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-sm font-bold text-white">
                <span className={`h-2 w-2 rounded-full ${f.dot}`} />
                {f.pair}
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-[0.16em] ${f.tone}`}>{f.tag}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white/90">{f.idea}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/50">{f.reason}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 rounded-2xl bg-signal/10 px-5 py-4 text-xs leading-relaxed text-signal">
        Every idea comes with its reasoning. You check it, you decide. Signals are never orders.
      </p>
    </div>
  );
}

const whatYouGet = [
  "A direction idea: long, short, or stay out",
  "The reasoning behind it, written in plain words",
  "Key levels to watch for entries and stop planning",
  "A clear label that it's an idea, not advice",
];

const howToUse = [
  {
    title: "Treat Every Signal As A Starting Point",
    text: "A signal is the beginning of your own research, never the end of it.",
  },
  {
    title: "Check The Reasoning Against Your Analysis",
    text: "If you can't explain the logic in your own words, don't take the trade.",
  },
  {
    title: "Plan Your Stop Before You Enter",
    text: "Know exactly where you're wrong before you risk anything.",
  },
  {
    title: "Never Risk Money You Can't Afford To Lose",
    text: "This rule applies to every trade, signal or no signal.",
  },
];

const faqs = [
  {
    q: "Do Signals Guarantee Profits?",
    a: "No. Nothing can guarantee profits in trading. Signals are ideas based on market data, and every idea can lose. Plan accordingly.",
  },
  {
    q: "Are Signals Financial Advice?",
    a: "No. Signals are information and ideas, not personalized advice. Only you can decide what's right for your situation.",
  },
  {
    q: "How Often Do Signals Update?",
    a: "As market conditions change. Some days bring several ideas, some bring none. A quiet day is also useful information.",
  },
];

export default function AiTradingSignalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 06"
        title="AI Trading Signals"
        sub="Signal ideas with the reasoning attached. See what the AI sees, check the logic yourself, and decide with your own judgment."
        ctaText="See Sample Signals"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<SignalFeedVisual />}
      />
      <ToolsStrip active="/ai-trading-signals" />

      <div className="border-b border-white/10 bg-brand-900/40">
        <div className="container-x flex items-center gap-3 py-4">
          <span className="h-2 w-2 shrink-0 rounded-full bg-brand-300 animate-pulse-soft" />
          <p className="text-xs leading-relaxed text-white/70">
            Honest note up front: AI signals are ideas, not predictions. Past signals are not a promise of future
            results.
          </p>
        </div>
      </div>

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What A Signal Includes
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Ideas With Their Homework Shown
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Most signal services sell mystery. We sell transparency. If an idea can't be explained in plain words,
              it doesn't reach your feed.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-6">
              {whatYouGet.map((item) => (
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

      <section className="bg-brand-50 py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                Use Them Safely
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                How To Use Signals Safely
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-brand-900/65 sm:text-base">
                Signals work best when you stay in charge. These four rules keep it that way.
              </p>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-x-14 gap-y-12 sm:grid-cols-2">
            {howToUse.map((h, i) => (
              <Reveal key={h.title} delay={i * 100}>
                <div className="flex items-start gap-5">
                  <span className="text-4xl font-extrabold leading-none text-outline-brand">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-900/65">{h.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                The Fine Print
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                What Signals Never Include
              </h2>
              <div className="mt-8 space-y-3 text-left">
                {[
                  "No guaranteed wins, because those don't exist",
                  "No pressure to act before you understand the idea",
                  "No promises of specific returns on any trade",
                  "No advice about your personal financial situation",
                ].map((line) => (
                  <p key={line} className="flex items-start gap-3 border-t border-brand-900/10 pt-4 text-sm leading-relaxed text-brand-900/75 sm:text-base">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-400/10 text-red-500">✕</span>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-14 border-t border-brand-900/10 pt-8">
              <Link href="/backtesting" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: Backtesting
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
                Trading Signals Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Signals Should Make You Think, Not Obey"
        sub="Open your free Syntek AI account and see how different transparent signals feel."
        ctaText="Start Free Today"
        note="AI signals are not predictions and not financial advice. Trading involves substantial risk."
      />
    </>
  );
}
