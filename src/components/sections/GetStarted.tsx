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
    <section id="get-started" className="scroll-mt-20 bg-white py-24 text-brand-950 lg:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              Get Started
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              Get Started In Three Simple Steps
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-brand-900/65 sm:text-base">
              From zero to practicing trader in one afternoon. That's the whole onboarding, honestly.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative text-center">
                {i < steps.length - 1 && (
                  <span
                    className="absolute -right-6 top-7 hidden text-brand-300 sm:block"
                    aria-hidden="true"
                  >
                    <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                      <path d="M1 7h20m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                )}
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-xl font-bold text-white shadow-lg shadow-brand-600/30">
                  {s.n}
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mx-auto mt-2.5 max-w-[240px] text-sm leading-relaxed text-brand-900/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-14 flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/#start" className="btn-signal">
                Create Your Free Account
              </Link>
              <Link href="/#features" className="btn-ghost-brand">
                See The Full Toolkit
              </Link>
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs font-semibold text-brand-900/60">
                  <IconCheck className="h-4 w-4 text-brand-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
