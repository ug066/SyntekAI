import Link from "next/link";
import Ticker from "@/components/Ticker";
import HeroContainers from "@/components/HeroContainers";

const stats = [
  { value: "07", label: "AI Tools In One Platform" },
  { value: "24/7", label: "Market Coverage On Your Screen" },
  { value: "$0", label: "Needed To Start Practicing" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 42%, rgba(27,97,86,0.28), transparent 70%), radial-gradient(40% 40% at 10% 10%, rgba(126,192,179,0.07), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)",
        }}
      />

      <div className="container-x relative grid min-h-[100svh] items-center gap-2 pb-8 pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-10 lg:pt-28">
        <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse-soft" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              AI Trading Platform For Global Traders
            </span>
          </div>

          <h1
            className="animate-rise mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[62px]"
            style={{ animationDelay: "120ms" }}
          >
            Trade Smarter With{" "}
            <span className="bg-gradient-to-r from-brand-300 via-brand-100 to-brand-300 bg-clip-text text-transparent">
              Syntek AI
            </span>
          </h1>

          <p
            className="animate-rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg lg:mx-0"
            style={{ animationDelay: "240ms" }}
          >
            Seven AI tools in one dashboard. Read the market in plain words, test your ideas with virtual funds, and
            plan your risk before you commit a single real dollar.
          </p>

          <div
            className="animate-rise mx-auto mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4 lg:mx-0"
            style={{ animationDelay: "360ms" }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/15 bg-white/5 px-3 py-5 backdrop-blur-md sm:px-4"
              >
                <p className="text-2xl font-bold text-signal sm:text-3xl">{s.value}</p>
                <p className="mt-2 text-[11px] font-medium leading-snug text-white/70 sm:text-xs">{s.label}</p>
              </div>
            ))}
          </div>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            style={{ animationDelay: "440ms" }}
          >
            <Link href="/#start" className="btn-signal">
              Start Free Today
            </Link>
            <Link href="/#features" className="btn-ghost-dark">
              Explore The Tools
            </Link>
          </div>

          <p
            className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/60 lg:justify-start"
            style={{ animationDelay: "520ms" }}
          >
            <span>No credit card needed</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Virtual funds to practice</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Works in your browser</span>
          </p>
        </div>

        <HeroContainers />
      </div>

      <div className="relative">
        <Ticker />
      </div>
    </section>
  );
}
