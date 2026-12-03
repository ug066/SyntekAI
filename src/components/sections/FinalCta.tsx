import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section id="start" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-brand-600 px-6 py-16 text-center sm:px-12 lg:py-24">
            <div
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{
                backgroundImage: "radial-gradient(rgba(0,0,0,0.35) 1px, transparent 1.4px)",
                backgroundSize: "26px 26px",
              }}
              aria-hidden="true"
            />
            {/* static circuit traces in the corners */}
            <svg className="pointer-events-none absolute left-0 top-0 hidden h-40 w-72 md:block" viewBox="0 0 288 160" fill="none" aria-hidden="true">
              <path d="M0 40 H80 L120 80 H200" stroke="rgba(0,0,0,0.45)" strokeWidth="2" />
              <path d="M0 96 H48 L80 128 H150" stroke="rgba(0,0,0,0.45)" strokeWidth="2" />
              <circle cx="200" cy="80" r="6" fill="#1b6156" stroke="#000" strokeWidth="2" />
              <circle cx="150" cy="128" r="6" fill="#1b6156" stroke="#000" strokeWidth="2" />
            </svg>
            <svg className="pointer-events-none absolute bottom-0 right-0 hidden h-40 w-72 rotate-180 md:block" viewBox="0 0 288 160" fill="none" aria-hidden="true">
              <path d="M0 40 H80 L120 80 H200" stroke="rgba(0,0,0,0.45)" strokeWidth="2" />
              <path d="M0 96 H48 L80 128 H150" stroke="rgba(0,0,0,0.45)" strokeWidth="2" />
              <circle cx="200" cy="80" r="6" fill="#1b6156" stroke="#000" strokeWidth="2" />
              <circle cx="150" cy="128" r="6" fill="#1b6156" stroke="#000" strokeWidth="2" />
            </svg>

            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow justify-center text-white/80">
                <span className="h-px w-8 bg-black/40" />
                Ready When You Are
                <span className="h-px w-8 bg-black/40" />
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Your First Trade Shouldn't Cost You Real Money
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                Open your free Syntek AI account today. Practice with virtual funds, backtest your ideas, and move to
                live trading only when you feel ready.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#signup"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Create Your Free Account
                </Link>
                <Link
                  href="/#features"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Explore The Tools
                </Link>
              </div>
              <p className="mt-8 text-xs leading-relaxed text-white/65">
                Trading involves risk and you can lose part or all of your capital. Nothing on Syntek AI is financial
                advice.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
