import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "AI Market Analysis | AI Trading",
  description:
    "Read market conditions in plain words with Syntek AI market analysis. Spot trends, momentum, and shifting conditions before you place your next trade.",
  keywords: [
    "AI market analysis",
    "Syntek AI",
    "AI trading analysis",
    "market trend analysis",
    "crypto market analysis AI",
    "stock market analysis tools",
  ],
  alternates: { canonical: "https://syntekai.com/ai-market-analysis" },
};

const bars = [
  { label: "Trend Direction", value: "Up", width: "86%", tone: "bg-signal" },
  { label: "Momentum", value: "Rising", width: "72%", tone: "bg-brand-300" },
  { label: "Volatility", value: "Normal", width: "44%", tone: "bg-brand-400" },
];

function MarketPulseVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Market Pulse</span>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
          AI Reading
        </span>
      </div>
      <div className="mt-7 space-y-6">
        {bars.map((b, i) => (
          <div key={b.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-white/70">{b.label}</span>
              <span className="font-bold text-white">{b.value}</span>
            </div>
            <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full ${b.tone} animate-rise`}
                style={{ width: b.width, animationDelay: `${300 + i * 250}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-7 rounded-2xl bg-signal/10 px-5 py-4 text-xs leading-relaxed text-signal">
        Market summary: trend up, momentum rising, volatility normal. Read the full breakdown in your dashboard.
      </p>
    </div>
  );
}

const whatItDoes = [
  "Scans price movement and volume across your watchlist in one pass",
  "Summarizes trend direction, momentum, and market conditions in plain words",
  "Flags shifting conditions so you can adapt instead of reacting late",
  "Turns a daily market read into minutes instead of hours",
];

const steps = [
  {
    n: "01",
    title: "Pick Your Markets",
    text: "Add the instruments you care about to your watchlist. Crypto, stocks, forex, whatever you trade.",
  },
  {
    n: "02",
    title: "Let The AI Read The Room",
    text: "Syntek AI checks price action, trend strength, and momentum across your watchlist and summarizes what it sees.",
  },
  {
    n: "03",
    title: "Trade With Context",
    text: "Open your dashboard for a plain language market read you can actually use before each trading session.",
  },
];

const benefits = [
  {
    title: "Catch Trend Shifts Early",
    text: "Markets change fast. A clear daily read helps you notice when conditions turn before your positions pay the price.",
  },
  {
    title: "Compare Markets At A Glance",
    text: "See which instruments are trending and which are choppy, so your attention goes where the opportunity is.",
  },
  {
    title: "Cut Emotional Decisions",
    text: "When the AI summary disagrees with your impulse, that pause can save you from a rushed, expensive entry.",
  },
  {
    title: "Build A Daily Routine",
    text: "Five minutes of analysis before you trade keeps you grounded in what's happening, not what you hope happens.",
  },
];

const faqs = [
  {
    q: "Does AI Market Analysis Predict The Future?",
    a: "No. It reads current conditions and recent history and explains them clearly. Markets can always surprise you, so treat every read as context, not certainty.",
  },
  {
    q: "Do I Need Technical Knowledge To Use It?",
    a: "No. Findings come with plain language explanations, so beginners get value from day one and experienced traders save time.",
  },
  {
    q: "Which Markets Can It Analyze?",
    a: "Popular crypto, stock, and forex markets. Your dashboard lists exactly what's available in your region.",
  },
];

export default function AiMarketAnalysisPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 01"
        title="AI Market Analysis"
        sub="Know what the market is doing before you act. Syntek AI reads market conditions and explains them in plain words, so you trade with context instead of guesswork."
        ctaText="Start Analyzing Free"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<MarketPulseVisual />}
      />
      <ToolsStrip active="/ai-market-analysis" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What It Does
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Market Read You Can Actually Use
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Most traders open their charts with no idea what the broader market is doing. AI market analysis fixes
              that in minutes, not hours.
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

      <section className="bg-brand-50 py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow justify-center text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                How It Works
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                From Watchlist To Clear Read In Three Steps
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="text-center">
                  <span className="text-5xl font-extrabold leading-none text-outline-brand">{s.n}</span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[260px] text-sm leading-relaxed text-brand-900/65">{s.text}</p>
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
                What Better Market Context Gives You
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
              <Link href="/ai-chart-analysis" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: AI Chart Analysis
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
                AI Market Analysis Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="See The Market Before You Trade"
        sub="Open your free Syntek AI account and get your first plain language market read in minutes."
        ctaText="Start Free Today"
        note="Trading involves risk. AI analysis is information, not financial advice."
      />
    </>
  );
}
