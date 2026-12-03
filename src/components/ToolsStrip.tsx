import Link from "next/link";

const tools = [
  { name: "AI Market Analysis", href: "/ai-market-analysis" },
  { name: "AI Chart Analysis", href: "/ai-chart-analysis" },
  { name: "Paper Trading Simulator", href: "/paper-trading-simulator" },
  { name: "Strategy Builder", href: "/strategy-builder" },
  { name: "Risk Management", href: "/risk-management" },
  { name: "AI Trading Signals", href: "/ai-trading-signals" },
  { name: "Backtesting", href: "/backtesting" },
];

export default function ToolsStrip({ active }: { active: string }) {
  return (
    <div className="border-b border-white/10 bg-brand-950">
      <div className="container-x">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-4">
          <span className="mr-2 shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
            Platform Tools
          </span>
          {tools.map((t) => {
            const isActive = t.href === active;
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-signal bg-signal text-brand-950"
                    : "border-white/15 text-white/65 hover:border-white/40 hover:text-white"
                }`}
              >
                {t.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
