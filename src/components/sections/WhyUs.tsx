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
    <section id="why" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-signal">
                <span className="pad" />
                <span className="h-px w-8 bg-brand-600" />
                Why Syntek AI
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Why Traders Choose Syntek AI
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
                Plenty of platforms sell hype. We built Syntek AI around the boring stuff that actually keeps you in the
                game: practice, planning, and honest risk management.
              </p>
            </div>
            <Link href="/#signup" className="btn-ghost-brand shrink-0 self-start lg:self-end">
              Start Free Today
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={Math.min((i % 3) * 90, 270)} className="h-full">
              <div className="group relative h-full bg-black p-8 transition-colors duration-300 hover:bg-[#020a08] sm:p-9">
                <span className="absolute left-0 top-0 h-0.5 w-0 bg-brand-600 transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="pad !h-3 !w-3" />
                  <span className="text-sm font-bold tracking-[0.2em] text-signal">{r.n}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-white sm:text-xl">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55 sm:text-base">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
