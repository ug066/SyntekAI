import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconCheck } from "@/components/icons";

const steps = [
  { n: "1", title: "Sign Up Free", text: "Create your account in minutes. No credit card asked." },
  { n: "2", title: "Practice With Virtual Funds", text: "Trade the simulator, run backtests, and build strategies." },
  { n: "3", title: "Trade When You're Ready", text: "Step into live trading with your plan already proven." },
];

const perks = ["Free plan included", "No credit card", "No downloads", "Cancel anytime"];

export default function GetStarted() {
  return (
    <section id="get-started" className="scroll-mt-20 border-t border-white/10 bg-ink py-24 lg:py-32">
      <div className="container-x">
        <div className="chip-card relative overflow-hidden px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="pcb-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

          <div className="relative grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
            <Reveal>
              <p className="eyebrow text-signal">
                <span className="pad" />
                <span className="h-px w-8 bg-brand-600" />
                Get Started
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
                Get Started In Three Simple Steps
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
                From zero to practicing trader in one afternoon. That's the whole onboarding, honestly.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://vectorai360.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Create Your Free Account with Vector AI 360"
                  className="btn-signal"
                >
                  Create Your Free Account
                </a>
                <Link href="/#features" className="btn-ghost-brand">
                  See The Full Toolkit
                </Link>
              </div>
              <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs font-semibold text-white/60">
                    <IconCheck className="h-4 w-4 text-signal" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="relative">
              <span className="absolute bottom-10 left-[47px] top-10 w-0.5 bg-brand-600 sm:left-[51px]" aria-hidden="true" />
              <div className="space-y-4">
                {steps.map((s, i) => (
                  <Reveal key={s.n} delay={i * 120}>
                    <div className="relative flex flex-col rounded-2xl border border-white/10 bg-black p-5 sm:p-6">
                      <span className="relative z-10 grid h-14 w-14 place-items-center rounded-xl bg-brand-600 text-xl font-bold text-white">
                        {s.n}
                      </span>
                      <div className="mt-5 w-full">
                        <h3 className="text-lg font-bold text-white">{s.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
