import Reveal from "@/components/Reveal";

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
    <section id="what-is" className="relative scroll-mt-20 overflow-hidden bg-brand-50 py-24 text-brand-950 lg:py-32">
      <span
        className="pointer-events-none absolute -top-8 right-0 select-none text-[180px] font-extrabold leading-none tracking-tight text-outline-brand lg:text-[260px]"
        aria-hidden="true"
      >
        SYNTEK
      </span>

      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              About The Platform
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              What Is Syntek AI?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-900/70 sm:text-lg">
              Syntek AI is an AI trading platform built for one job: helping you make calmer, better informed trading
              decisions, whether you're placing your first trade or your thousandth.
            </p>
          </Reveal>
        </div>

        <div className="space-y-10">
          {points.map((p, i) => (
            <Reveal key={p.n} delay={i * 100}>
              <div className="group border-t border-brand-900/10 pt-8">
                <div className="flex items-start gap-6">
                  <span className="text-5xl font-extrabold leading-none text-outline-brand transition-colors duration-300 group-hover:text-brand-600 sm:text-6xl">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{p.title}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-900/65 sm:text-base">{p.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
