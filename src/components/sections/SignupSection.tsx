import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { IconCheck } from "@/components/icons";

const perks = ["Free plan included", "No credit card", "No downloads", "Cancel anytime"];

export default function SignupSection() {
  return (
    <section id="signup" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-black py-24 lg:py-32">
      <div className="pcb-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="eyebrow text-signal">
            <span className="pad" />
            <span className="h-px w-8 bg-brand-600" />
            Get Started
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
            Create Your Free Account
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Open your free Syntek AI account today. Practice with virtual funds, backtest your ideas, and move to live
            trading only when you feel ready.
          </p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2 text-xs font-semibold text-white/60">
                <IconCheck className="h-4 w-4 text-signal" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="chip-card p-6 sm:p-9">
            <LeadForm formName="home-lead-form" heading="Open Your Account In 1 Minute" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
