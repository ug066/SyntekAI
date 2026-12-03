import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IconCheck } from "@/components/icons";

export const metadata: Metadata = {
  title: "Risk Disclosure",
  description:
    "Understand the real risks of trading before you start. Syntek AI risk disclosure covers market risk, AI limitations, virtual trading, and why no one can guarantee profits.",
  alternates: { canonical: "https://official-syntekai.com/risk-disclosure" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "Trading Involves Real Risk",
    body: "Trading any market, including crypto, stocks, and forex, involves substantial risk. Prices move against positions every day, sometimes violently. You can lose part or all of the money you trade with, and losses can happen quickly.",
  },
  {
    h: "No One Can Guarantee Profits",
    body: "Anyone who promises guaranteed returns is lying to you. Markets are uncertain by nature. Syntek AI never promises profits, specific returns, or winning trades, and you should be suspicious of anyone who does.",
  },
  {
    h: "AI Has Limits",
    body: "AI tools analyze data and produce ideas, but they cannot predict the future. Analyses can be wrong, signals can fail, and backtests can mislead. Treat every AI output as information to check, never as certainty to follow.",
  },
  {
    h: "Virtual Trading Is Not Real Trading",
    body: "The paper trading simulator uses virtual funds with no real money at stake. This is excellent for learning, but it cannot fully replicate the emotional pressure of live trading. Good simulator results do not guarantee good live results.",
  },
  {
    h: "Backtesting Shows The Past, Not The Future",
    body: "A strategy that performed well on historical data can still lose money going forward. Markets change, and past performance never guarantees future results. Use backtesting to filter ideas, not to promise outcomes.",
  },
  {
    h: "Risk Management Reduces Risk, It Never Removes It",
    body: "Position sizing and stop losses help control how much you lose, but they cannot prevent losses entirely. In fast markets, stops can fill far from your planned level.",
  },
  {
    h: "Emotions Are Part Of The Risk",
    body: "Fear, greed, and FOMO push traders into impulsive decisions. Even the best tools cannot remove your emotions. Discipline and a written plan are your best defense.",
  },
  {
    h: "Only Risk Money You Can Afford To Lose",
    body: "Never trade with money you need for rent, bills, education, or emergencies. If losing the money would change your life, do not trade with it.",
  },
  {
    h: "Do Your Own Research",
    body: "No tool, signal, or article replaces your own judgment. Understand every instrument and every trade before you enter it. If you cannot explain your reasoning in plain words, you are not ready for the trade.",
  },
  {
    h: "Consider Professional Advice",
    body: "Syntek AI is educational software, not a financial advisor. If you are unsure about your situation, speak with a licensed financial professional who understands your personal circumstances.",
  },
  {
    h: "You Accept These Risks",
    body: "By using Syntek AI, you acknowledge that trading involves substantial risk, that you are responsible for your own decisions, and that you are trading with money you can afford to lose.",
  },
];

const rules = [
  "Never trade money you cannot afford to lose",
  "Never enter a trade without a planned stop",
  "Never follow a signal you do not understand",
  "Never risk more than a small, planned percentage per trade",
  "Practice with virtual funds before using real money",
];

export default function RiskDisclosurePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Risk Disclosure"
        sub="The honest truth about trading risk. Read this before you place a single trade on any platform."
        ctaText="Back To Home"
        ctaHref="/"
      />

      <section className="border-t border-white/10 bg-ink py-16 text-white lg:py-20">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                Last Updated: 3 December 2026
              </p>
              <div className="mt-10 space-y-10">
                {sections.map((s) => (
                  <div key={s.h}>
                    <h2 className="text-xl font-bold">{s.h}</h2>
                    <p className="mt-3.5 text-sm leading-relaxed text-white/65 sm:text-base">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black py-16 text-white lg:py-20">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold">Five Rules That Keep You Safer</h2>
              <ul className="mt-8 space-y-4">
                {rules.map((r) => (
                  <li key={r} className="flex items-start gap-4 border-t border-white/10 pt-5 first:border-t-0 first:pt-0">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-600 bg-brand-600/15 text-white">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-white/75 sm:text-base">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
