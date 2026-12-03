import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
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
  alternates: { canonical: "https://syntekai.com/ai-chart-analysis" },
};

const candles: { o: number; c: number; h: number; l: number }[] = [
  { o: 120, c: 140, h: 146, l: 116 },
  { o: 140, c: 132, h: 148, l: 126 },
  { o: 132, c: 150, h: 156, l: 130 },
  { o: 150, c: 144, h: 158, l: 138 },
  { o: 144, c: 168, h: 172, l: 142 },
  { o: 168, c: 158, h: 176, l: 152 },
  { o: 158, c: 184, h: 188, l: 156 },
  { o: 184, c: 176, h: 192, l: 170 },
  { o: 176, c: 200, h: 204, l: 174 },
  { o: 200, c: 190, h: 210, l: 184 },
  { o: 190, c: 218, h: 222, l: 188 },
  { o: 218, c: 236, h: 240, l: 214 },
];

function CandleVisual() {
  const y = (v: number) => 260 - (v - 100) * 1.15;
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">AI Chart Reading</span>
        </div>
        <span className="rounded-full bg-signal/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-signal">
          Pattern Found
        </span>
      </div>
      <svg viewBox="0 0 480 270" className="mt-5 w-full">
        {[60, 110, 160, 210].map((yy) => (
          <line key={yy} x1="0" y1={yy} x2="480" y2={yy} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        ))}
        {candles.map((cd, i) => {
          const x = 28 + i * 37;
          const up = cd.c >= cd.o;
          const color = up ? "#7ec0b3" : "#f87171";
          const bodyTop = y(Math.max(cd.o, cd.c));
          const bodyH = Math.max(4, Math.abs(y(cd.o) - y(cd.c)));
          return (
            <g key={i}>
              <line x1={x} y1={y(cd.h)} x2={x} y2={y(cd.l)} stroke={color} strokeWidth="1.6" />
              <rect x={x - 9} y={bodyTop} width="18" height={bodyH} rx="3" fill={color} />
            </g>
          );
        })}
        <line x1="28" y1={y(232)} x2="440" y2={y(232)} stroke="#7ec0b3" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="6 6" />
        <text x="28" y={y(232) - 8} fill="#7ec0b3" fontSize="13" fontWeight="600" fontFamily="inherit">
          Resistance turned support
        </text>
        <text x="330" y="38" fill="#82bdae" fontSize="13" fontWeight="600" fontFamily="inherit">
          Higher lows
        </text>
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Pattern</p>
          <p className="mt-1 text-sm font-bold text-signal">Uptrend</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Key Level</p>
          <p className="mt-1 text-sm font-bold text-white">232</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Read</p>
          <p className="mt-1 text-sm font-bold text-white">Clear</p>
        </div>
      </div>
    </div>
  );
}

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
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<CandleVisual />}
      />
      <ToolsStrip active="/ai-chart-analysis" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What It Does
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Charts That Explain Themselves
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              A price chart is just history in pictures. AI chart analysis reads that history for you and puts the
              important parts into words.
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

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-600">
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
              <Link href="/paper-trading-simulator" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: Paper Trading Simulator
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
