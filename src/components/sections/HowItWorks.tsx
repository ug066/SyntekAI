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
    <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden bg-brand-950 py-24 lg:py-32">
      <div className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full bg-signal/10 blur-[130px]" aria-hidden="true" />

      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-signal">
              <span className="h-px w-8 bg-signal" />
              Simple By Design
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
          <div
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div className="group relative text-center">
                  <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/5 text-signal transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-brand-950">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <span className="mt-6 block text-4xl font-extrabold leading-none text-outline-signal transition-colors duration-300 group-hover:text-signal">
                    {s.n}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mx-auto mt-2.5 max-w-[260px] text-sm leading-relaxed text-white/55">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
