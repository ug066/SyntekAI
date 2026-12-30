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
  title: "AI Chart Analysis | Read Charts In Plain Words",
  description:
    "Syntek AI chart analysis spots patterns, trends, and key levels on any price chart and explains them in plain words, so you know exactly what you're looking at.",
  keywords: [
    "AI chart analysis",
    "Syntek AI",
    "chart pattern recognition AI",
    "technical analysis AI",
    "candlestick pattern analysis",
    "support and resistance levels",
  ],
  alternates: { canonical: "https://official-syntekai.com/ai-chart-analysis" },
};

const whatItDoes = [
  "Recognizes common patterns like trends, ranges, and breakouts",
  "Reads key indicators and explains what they suggest in plain words",
  "Marks support and resistance levels you should keep on your radar",
  "Turns a wall of candles into a short, clear summary",
];

const steps = [
  {
    n: "01",
    title: "Open Any Chart",
    text: "Pick any instrument and timeframe that fits your trading style, from minutes to months.",
  },
  {
    n: "02",
    title: "AI Scans The Picture",
    text: "Syntek AI reads the candles, the trends, and the levels, and writes notes directly on your chart.",
  },
  {
    n: "03",
    title: "Read The Notes",
    text: "Each note explains what was spotted and why it matters, in language a beginner can follow.",
  },
];

const benefits = [
  {
    title: "Spot Patterns Before They Finish",
    text: "Patterns are easiest to trade while they're forming. AI notes help you see them while they still matter.",
  },
  {
    title: "Understand What Indicators Say",
    text: "No more memorizing indicator math. You get the conclusion and the reason, clearly stated.",
  },
  {
    title: "Learn Chart Language Faster",
    text: "Every AI note doubles as a mini lesson, so your own chart reading improves week by week.",
  },
  {
    title: "Spend Less Time Staring",
    text: "The AI does the first pass, so you start each session with structure instead of a blank stare.",
  },
];

const faqs = [
  {
    q: "Is The AI Right About Every Pattern?",
    a: "No, and no tool ever will be. Chart analysis spots what's likely and explains why. The final decision is always yours.",
  },
  {
    q: "Does It Replace My Own Chart Reading?",
    a: "No. Think of it as a second pair of eyes. Most traders use it to confirm their own read or catch things they missed.",
  },
  {
    q: "Which Timeframes Does It Support?",
    a: "Popular timeframes from minutes to months. Pick the one that matches your trading style.",
  },
];

export default function AiChartAnalysisPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 02"
        title="AI Chart Analysis"
        sub="Price charts are loud. Syntek AI reads the noise for you, spotting patterns, trends, and key levels, then explains them in plain words."
        ctaText="Read Your First Chart"
        ctaHref="/#signup"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={
          <IsoBoard
            eager
            size="lg"
            title="AI"
            sub="CHARTS"
            nodes={[
          { label: "Support" },
          { label: "Resistance" },
          { label: "Breakout" },
          { label: "Pattern" },
          { label: "Trend Shift" },
          { label: "Key Level" },
            ]}
          />
        }
      />
      <ToolsStrip active="/ai-chart-analysis" />

      <section className="border-t border-white/10 bg-black py-24 text-white lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-signal">
              <span className="h-px w-8 bg-brand-600" />
              What It Does
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Charts That Explain Themselves
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              A price chart is just history in pictures. AI chart analysis reads that history for you and puts the
              important parts into words.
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
                From Noise To Signal In Three Steps
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="text-center">
                  <span className="text-5xl font-extrabold leading-none text-outline-signal">{s.n}</span>
                  <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[260px] text-sm leading-relaxed text-white/55">{s.text}</p>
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
                What Clear Chart Reads Give You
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
              <Link href="/paper-trading-simulator" className="group inline-flex items-center gap-3 text-sm font-bold text-signal transition-colors hover:text-white">
                Next tool: Paper Trading Simulator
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
                AI Chart Analysis Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Start Reading Charts With Confidence"
        sub="Open your free Syntek AI account and see what your favorite charts have been trying to tell you."
        ctaText="Start Free Today"
        note="Chart analysis is information, not financial advice. Trading involves risk."
      />
    </>
  );
}
