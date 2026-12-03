import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Risk Management | Plan The Downside First",
  description:
    "Syntek AI risk management tools help you size positions, set stops, and track exposure, so one bad trade can't turn into a bad month.",
  keywords: [
    "trading risk management",
    "position sizing",
    "stop loss planning",
    "risk management tools",
    "Syntek AI",
    "capital protection trading",
  ],
  alternates: { canonical: "https://syntekai.com/risk-management" },
};

function GaugeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Risk Per Trade</span>
        </div>
        <span className="rounded-full bg-signal/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-signal">
          Within Plan
        </span>
      </div>
      <svg viewBox="0 0 480 240" className="mt-4 w-full">
        <path d="M 60 200 A 180 180 0 0 1 420 200" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="22" strokeLinecap="round" />
        <path d="M 60 200 A 180 180 0 0 1 180 84" fill="none" stroke="#f87171" strokeWidth="22" strokeLinecap="round" />
        <path d="M 180 84 A 180 180 0 0 1 300 84" fill="none" stroke="#7ec0b3" strokeWidth="22" strokeLinecap="round" />
        <path d="M 300 84 A 180 180 0 0 1 420 200" fill="none" stroke="#2f8070" strokeWidth="22" strokeLinecap="round" />
        <g className="animate-rise" style={{ animationDelay: "600ms" }}>
          <line x1="240" y1="230" x2="302" y2="118" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="240" cy="230" r="10" fill="#ffffff" />
        </g>
        <text x="240" y="60" fill="#7ec0b3" fontSize="30" fontWeight="800" textAnchor="middle" fontFamily="inherit">
          2%
        </text>
        <text x="240" y="80" fill="rgba(255,255,255,0.5)" fontSize="12" fontWeight="600" textAnchor="middle" fontFamily="inherit">
          of your account
        </text>
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Position Size</p>
          <p className="mt-1 text-sm font-bold text-white">Auto Set</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Stop Level</p>
          <p className="mt-1 text-sm font-bold text-white">Placed</p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Exposure</p>
          <p className="mt-1 text-sm font-bold text-signal">Healthy</p>
        </div>
      </div>
    </div>
  );
}

const whatYouGet = [
  "A position size planner based on the risk you choose per trade",
  "Stop loss planning with clear levels before you ever enter",
  "An exposure tracker across all your open positions",
  "Risk reward checks before you confirm any entry",
];

const steps = [
  {
    n: "01",
    title: "Set Your Risk Budget",
    text: "Decide the maximum you're willing to lose on any single trade. Most traders pick a small, fixed percentage.",
  },
  {
    n: "02",
    title: "Size Every Position",
    text: "The planner calculates your position size from your risk budget automatically. No mental math.",
  },
  {
    n: "03",
    title: "Place Your Stops",
    text: "Define your stop level before entry, so the worst case is known before the trade begins.",
  },
  {
    n: "04",
    title: "Review And Adjust",
    text: "Check your total exposure regularly and adjust as markets and your account change.",
  },
];

const benefits = [
  {
    title: "Small Losses Keep You In The Game",
    text: "Traders fail by blowing up accounts, not by losing small, planned amounts. Risk tools keep losses survivable.",
  },
  {
    title: "Stops Remove Panic Decisions",
    text: "When your exit is planned in advance, you never have to decide what to do in the middle of a panic.",
  },
  {
    title: "Know Your Total Exposure",
    text: "Five small positions can add up fast. The tracker shows your real combined risk at all times.",
  },
  {
    title: "No Single Trade Can Sink You",
    text: "A planned position size means one bad trade hurts a little, never everything.",
  },
];

const faqs = [
  {
    q: "What Is A Risk Budget?",
    a: "It's the maximum amount you're willing to lose on one trade, usually a small percentage of your account. It's the number that decides your position size.",
  },
  {
    q: "Do Risk Tools Guarantee I Won't Lose?",
    a: "No. Every trade can lose, and stops can be hit in fast markets. Risk tools control how much you lose, which is what keeps you trading another day.",
  },
  {
    q: "Is Risk Management Only For Pros?",
    a: "Opposite. Beginners need it most, because early losses are what push most people out of trading for good.",
  },
];

export default function RiskManagementPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 05"
        title="Risk Management"
        sub="Plan the downside before you chase the upside. Syntek AI risk tools help you size positions, set stops, and keep one bad trade from becoming a bad month."
        ctaText="Start Managing Risk"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<GaugeVisual />}
      />
      <ToolsStrip active="/risk-management" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What You Get
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Tools That Think About Loss First
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Most platforms wait until after your trade to talk about risk. These tools put it where it belongs:
              before you enter.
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
                How It Works
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                A Risk Plan In Four Steps
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 110}>
                <div className="text-center">
                  <span className="text-5xl font-extrabold leading-none text-outline-brand">{s.n}</span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[240px] text-sm leading-relaxed text-brand-900/65">{s.text}</p>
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
                Why Risk Comes First
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Why Risk Comes Before Returns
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
              <Link href="/ai-trading-signals" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: AI Trading Signals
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
                Risk Management Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Protect Your Capital Before You Chase Returns"
        sub="Open your free Syntek AI account and put a real risk plan behind every trade."
        ctaText="Start Managing Risk"
        note="Risk tools control losses, they don't prevent them. Trading involves risk."
      />
    </>
  );
}
