import Reveal from "@/components/Reveal";
import IsoBoard from "@/components/IsoBoard";

const points = [
  {
    n: "01",
    title: "Seven Tools, One Dashboard",
    text: "Market analysis, chart reading, a paper trading simulator, a strategy builder, risk tools, signals, and backtesting. Everything talks to everything else.",
  },
  {
    n: "02",
    title: "Built For Practice First",
    text: "You can learn, test, and refine your approach with virtual funds before real money is ever involved. Mistakes here are free.",
  },
  {
    n: "03",
    title: "Honest About What AI Can And Can't Do",
    text: "Our tools give you information and ideas. They don't promise profits, because nobody can. We tell you that on every page.",
  },
];

export default function WhatIs() {
  return (
    <section id="what-is" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-black py-24 lg:py-32">
      <div className="pcb-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <span
        className="pointer-events-none absolute -top-6 right-0 select-none text-[160px] font-extrabold leading-none tracking-tight text-outline-signal opacity-40 lg:text-[240px]"
        aria-hidden="true"
      >
        SYNTEK
      </span>

      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow text-signal">
              <span className="pad" />
              <span className="h-px w-8 bg-brand-600" />
              About The Platform
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              What Is Syntek AI?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
              Syntek AI is an AI trading platform built for one job: helping you make calmer, better informed trading
              decisions, whether you're placing your first trade or your thousandth.
            </p>
          </Reveal>
          <div className="-mx-4 mt-4 sm:mx-0">
            <IsoBoard
              title="7"
              sub="AI TOOLS"
              nodes={[
                { label: "Market Analysis" },
                { label: "Charts" },
                { label: "Paper Trading" },
                { label: "Strategy" },
                { label: "Risk" },
                { label: "Signals" },
                { label: "Backtesting" },
              ]}
            />
          </div>
        </div>

        {/* cards hang off a vertical circuit trace */}
        <div className="relative pl-8 sm:pl-12">
          <span className="absolute bottom-6 left-[7px] top-6 w-0.5 bg-brand-600 sm:left-[15px]" aria-hidden="true" />
          <div className="space-y-6">
            {points.map((p, i) => (
              <Reveal key={p.n} delay={i * 100}>
                <div className="relative">
                  <span className="absolute -left-8 top-9 h-0.5 w-8 bg-brand-600 sm:-left-12 sm:w-12" aria-hidden="true" />
                  <span className="pad absolute -left-[33px] top-[31px] !h-4 !w-4 sm:-left-[41px]" aria-hidden="true" />
                  <div className="chip-card group p-7 sm:p-8">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-brand-600 bg-brand-600/15 text-lg font-bold text-white transition-colors duration-300 group-hover:bg-brand-600">
                        {p.n}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">{p.title}</h3>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">{p.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
