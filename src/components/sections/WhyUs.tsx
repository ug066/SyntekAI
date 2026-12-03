import Link from "next/link";
import Reveal from "@/components/Reveal";

const reasons = [
  {
    n: "01",
    title: "Everything In One Place",
    text: "No juggling five apps and three spreadsheets. Your analysis, testing, and risk tools live together.",
  },
  {
    n: "02",
    title: "Practice Without Consequence",
    text: "Virtual funds and backtesting let you make mistakes on fake money, not real money.",
  },
  {
    n: "03",
    title: "Plain Language, Not Jargon",
    text: "AI findings come with simple explanations, so you actually understand what you're acting on.",
  },
  {
    n: "04",
    title: "AI That Shows Its Work",
    text: "Every signal and analysis includes the reasoning behind it. You decide, not the machine.",
  },
  {
    n: "05",
    title: "Risk Comes Before Returns",
    text: "Position sizing and stop planning are built into the workflow, not bolted on at the end.",
  },
  {
    n: "06",
    title: "No Fake Promises",
    text: "We tell you what AI can do and what it can't. Guaranteed profits don't exist, and we won't pretend they do.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative scroll-mt-20 overflow-hidden bg-brand-50 py-24 text-brand-950 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              Why Syntek AI
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              Why Traders Choose Syntek AI
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70">
              Plenty of platforms sell hype. We built Syntek AI around the boring stuff that actually keeps you in the
              game: practice, planning, and honest risk management.
            </p>
            <Link
              href="/#start"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-colors hover:text-brand-600"
            >
              Start Free Today
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <div>
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={Math.min(i * 70, 280)}>
              <div className="group flex items-start gap-6 border-t border-brand-900/10 py-8 first:border-t-0 first:pt-0">
                <span className="text-4xl font-extrabold leading-none text-outline-brand transition-colors duration-300 group-hover:text-brand-600">
                  {r.n}
                </span>
                <div>
                  <h3 className="text-lg font-bold sm:text-xl">{r.title}</h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-brand-900/65 sm:text-base">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
