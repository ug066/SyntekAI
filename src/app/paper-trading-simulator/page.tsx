import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ToolsStrip from "@/components/ToolsStrip";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Paper Trading Simulator | Practice With Virtual Funds",
  description:
    "Practice trading with virtual funds in realistic market conditions with the Syntek AI paper trading simulator. Make beginner mistakes on fake money, not real money.",
  keywords: [
    "paper trading simulator",
    "paper trading",
    "virtual trading",
    "practice trading without risk",
    "demo trading account",
    "Syntek AI",
  ],
  alternates: { canonical: "https://syntekai.com/paper-trading-simulator" },
};

const stats = [
  { label: "Virtual Balance", value: "$100,000", tone: "text-signal" },
  { label: "Open Positions", value: "2", tone: "text-white" },
  { label: "Trades This Week", value: "14", tone: "text-white" },
  { label: "Practice Streak", value: "9 Days", tone: "text-signal" },
];

function PracticeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] rounded-3xl border border-white/10 bg-brand-950/60 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-9" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Practice Account</span>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
          Virtual Funds
        </span>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-4">
        {stats.map((s, i) => (
          <div key={s.label} className="animate-rise rounded-2xl border border-white/10 bg-white/[0.04] p-5" style={{ animationDelay: `${250 + i * 140}ms` }}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">{s.label}</p>
            <p className={`mt-2 text-xl font-bold sm:text-2xl ${s.tone}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-7 rounded-2xl bg-signal/10 px-5 py-4 text-xs leading-relaxed text-signal">
        No real money involved. Every win teaches, every mistake is free.
      </p>
    </div>
  );
}

const whatYouGet = [
  "A virtual balance to trade with from day one",
  "Realistic price moves so practice feels like the real thing",
  "Full access to charts, signals, and risk tools while you practice",
  "Progress stats that show what's working and what isn't",
];

const steps = [
  {
    n: "01",
    title: "Create Your Free Account",
    text: "Sign up in minutes. No deposit, no credit card, no strings attached.",
  },
  {
    n: "02",
    title: "Get Your Virtual Funds",
    text: "Your practice balance is ready the moment you log in. Start trading right away.",
  },
  {
    n: "03",
    title: "Trade Like It's Real",
    text: "Use the same charts, tools, and risk rules you'd use with real money. Build the habit properly.",
  },
  {
    n: "04",
    title: "Review Your Results",
    text: "Track your wins, losses, and decisions. The stats tell you where to improve next.",
  },
];

const benefits = [
  {
    title: "Build Habits Without Fear",
    text: "Fear and greed distort decisions. Without real money on the line, you build calm, repeatable habits first.",
  },
  {
    title: "Test Strategies For Free",
    text: "Run any idea through the simulator before you backtest it or trade it live. Bad ideas die cheap here.",
  },
  {
    title: "Learn The Platform Properly",
    text: "Make every button mistake on the simulator, so your first real trade runs smoothly.",
  },
  {
    title: "Find Your Edge Slowly",
    text: "There's no rush. Practice until your results are consistent, then move at your own pace.",
  },
];

const faqs = [
  {
    q: "Is Paper Trading The Same As Real Trading?",
    a: "Almost. Prices move realistically, but with no real money at stake, emotions like fear and greed aren't the same. It's still the safest way to learn.",
  },
  {
    q: "Can I Reset My Virtual Balance?",
    a: "Yes. You can reset your practice account whenever you want and start a fresh run.",
  },
  {
    q: "Do I Need To Deposit Anything?",
    a: "No, and we'll never ask. The simulator exists so you can learn without risking a single dollar.",
  },
];

export default function PaperTradingPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Tool 03"
        title="Paper Trading Simulator"
        sub="Practice with virtual funds in realistic market conditions. Make every beginner mistake on fake money, so your real account never has to."
        ctaText="Start Practicing Free"
        ctaHref="/#start"
        secondaryText="See All Tools"
        secondaryHref="/#features"
        visual={<PracticeVisual />}
      />
      <ToolsStrip active="/paper-trading-simulator" />

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              What You Get
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Full Trading Setup, Minus The Risk
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Pilots train in simulators before flying passengers. Traders deserve the same treatment, and Syntek AI
              gives it to you for free.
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
                From Signup To First Simulated Trade
              </h2>
            </div>
          </Reveal>
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute bottom-8 left-7 top-8 w-px bg-brand-900/10 sm:left-1/2" aria-hidden="true" />
            <div className="space-y-10">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 100}>
                  <div className={`relative flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10 ${i % 2 === 1 ? "sm:flex-row-reverse" : ""}`}>
                    <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-600 text-base font-bold text-white shadow-lg shadow-brand-600/30 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                      {s.n}
                    </span>
                    <div className={`sm:w-1/2 ${i % 2 === 1 ? "sm:pr-14 sm:text-right" : "sm:pl-14"}`}>
                      <h3 className="text-lg font-bold">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-900/65">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-brand-950 lg:py-28">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-brand-600">
                <span className="h-px w-8 bg-brand-600" />
                Why Practice First
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Why Smart Traders Practice First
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
              <Link href="/strategy-builder" className="group inline-flex items-center gap-3 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600">
                Next tool: Strategy Builder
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
                Paper Trading Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Your First Trade Shouldn't Cost You Real Money"
        sub="Open your free Syntek AI account and start practicing with virtual funds today."
        ctaText="Start Practicing Free"
        note="Simulated trading does not involve real money and cannot fully replicate live market conditions."
      />
    </>
  );
}
