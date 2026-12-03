import Reveal from "@/components/Reveal";
import { IconUser, IconGrid, IconBeaker, IconRocket } from "@/components/icons";

const steps = [
  {
    n: "01",
    icon: IconUser,
    title: "Create Your Free Account",
    text: "Sign up in minutes. No credit card, no downloads, no lock in.",
  },
  {
    n: "02",
    icon: IconGrid,
    title: "Pick Your Tools",
    text: "Open the AI analysis tools, load the simulator, or start building a strategy. Your call.",
  },
  {
    n: "03",
    icon: IconBeaker,
    title: "Practice And Test",
    text: "Trade with virtual funds and backtest your ideas against years of market history.",
  },
  {
    n: "04",
    icon: IconRocket,
    title: "Go Live When Ready",
    text: "Move to real trading on your own terms, with your risk tools already in your corner.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-black py-24 lg:py-32">
      <div className="pcb-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-signal">
              <span className="h-px w-8 bg-brand-600" />
              Simple By Design
              <span className="h-px w-8 bg-brand-600" />
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              How It Works
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base">
              No complicated setup and no steep learning curve. You can be practicing with virtual funds the same day
              you sign up.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-16">
          {/* circuit trace linking the steps */}
          <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-brand-600 lg:block" aria-hidden="true" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="group relative flex h-full flex-col items-center text-center">
                  <span className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border-2 border-brand-600 bg-black text-white transition-colors duration-300 group-hover:bg-brand-600">
                    <s.icon className="h-7 w-7" />
                  </span>
                  <span className="h-6 w-0.5 bg-brand-600" aria-hidden="true" />
                  <div className="chip-card w-full flex-1 p-6">
                    <span className="text-xs font-bold tracking-[0.2em] text-signal">STEP {s.n}</span>
                    <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>
                    <p className="mx-auto mt-2.5 max-w-[260px] text-sm leading-relaxed text-white/55">{s.text}</p>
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
