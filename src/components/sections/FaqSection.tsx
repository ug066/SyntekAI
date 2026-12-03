import Link from "next/link";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";

const faqs = [
  {
    q: "Is Syntek AI Free To Use?",
    a: "Yes. You can create an account and use the core tools, including the paper trading simulator, without paying anything. Any paid options introduced later will always be optional and clearly labeled.",
  },
  {
    q: "Do I Need Trading Experience To Start?",
    a: "No. Syntek AI is built for beginners and experienced traders alike. Plain language explanations walk you through each tool, and virtual funds let you learn at your own pace without any pressure.",
  },
  {
    q: "Do AI Signals Guarantee Profits?",
    a: "No. Nothing can. Signals are ideas based on market data, and every idea can lose money. Always check the reasoning, plan your risk, and never trade money you can't afford to lose.",
  },
  {
    q: "Can I Practice Without Risking Real Money?",
    a: "Yes. The paper trading simulator gives you virtual funds to trade in simulated market conditions. It's the safest way to build skill and test ideas before real money is involved.",
  },
  {
    q: "Can I Build My Own Strategy Without Coding?",
    a: "Yes. The strategy builder uses simple rules and menus, not code. You pick your entry conditions, exits, and risk limits, then backtest the whole thing against history.",
  },
  {
    q: "Which Markets Does Syntek AI Cover?",
    a: "Syntek AI is built for global traders across popular markets. Your dashboard shows exactly which instruments are available in your region.",
  },
  {
    q: "Is My Data Safe?",
    a: "Yes. Your connection is encrypted, your data is stored securely, and we never sell or share your information with anyone.",
  },
  {
    q: "What Makes Syntek AI Different?",
    a: "Most platforms chase hype. We focus on the skills that keep traders alive: practice, planning, and honest risk management, with AI that explains its reasoning in plain words.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="relative scroll-mt-20 border-t border-white/10 bg-black py-24 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow text-signal">
              <span className="pad" />
              <span className="h-px w-8 bg-brand-600" />
              FAQ
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 sm:text-base">
              The questions we hear most often, answered without the fine print games.
            </p>
            <Link href="/#signup" className="btn-signal mt-8">
              Start Free Today
            </Link>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <Faq items={faqs} tone="dark" />
        </Reveal>
      </div>
    </section>
  );
}
