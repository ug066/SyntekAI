import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section id="start" className="relative scroll-mt-20 overflow-hidden bg-brand-950 py-24 lg:py-32">
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/15 blur-[150px]" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center text-signal">
              <span className="h-px w-8 bg-signal" />
              Ready When You Are
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              Your First Trade Shouldn't Cost You Real Money
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Open your free Syntek AI account today. Practice with virtual funds, backtest your ideas, and move to
              live trading only when you feel ready.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/#get-started" className="btn-signal">
                Create Your Free Account
              </Link>
              <Link href="/#features" className="btn-ghost-dark">
                Explore The Tools
              </Link>
            </div>
            <p className="mt-8 text-xs leading-relaxed text-white/40">
              Trading involves risk and you can lose part or all of your capital. Nothing on Syntek AI is financial
              advice.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
