import Reveal from "@/components/Reveal";
import MarketTable from "@/components/MarketTable";

export default function LiveMarket() {
  return (
    <section id="live-market" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 lg:py-32">
      <div className="absolute -left-32 top-1/3 h-[380px] w-[380px] rounded-full bg-brand-600/30 blur-[140px]" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-signal">
                <span className="h-px w-8 bg-signal" />
                Live Market Data
              </p>
              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Live Market Data On Your Dashboard
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                Watch price action across popular markets as it happens, with AI insights always one click away.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-signal animate-pulse-soft" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Preview Mode</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm sm:p-6">
            <MarketTable />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
