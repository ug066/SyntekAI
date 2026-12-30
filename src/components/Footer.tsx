import Link from "next/link";

const toolLinks = [
  { name: "AI Market Analysis", href: "/ai-market-analysis" },
  { name: "AI Chart Analysis", href: "/ai-chart-analysis" },
  { name: "Paper Trading Simulator", href: "/paper-trading-simulator" },
  { name: "Strategy Builder", href: "/strategy-builder" },
  { name: "Risk Management", href: "/risk-management" },
  { name: "AI Trading Signals", href: "/ai-trading-signals" },
  { name: "Backtesting", href: "/backtesting" },
];

const quickLinks = [
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Live Market Data", href: "/#live-market" },
  { name: "Security And Trust", href: "/#security" },
  { name: "Reviews", href: "/#reviews" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/contact" },
];

const legalLinks = [
  { name: "Terms And Conditions", href: "/terms-and-conditions" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Risk Disclosure", href: "/risk-disclosure" },
];

export default function Footer() {
  return (
    <footer className="relative border-t-2 border-brand-600 bg-black">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center" aria-label="Syntek AI home page">
            {/* eslint-disable-next-line @next/next/no-img-element -- same raw asset as the preloaded nav logo */}
            <img src="/Syntek-Ai-Logo.webp" alt="Syntek AI logo" width={154} height={44} decoding="async" className="h-11 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            Seven AI trading tools in one place. Analyze markets, practice with virtual funds, and plan your risk
            before you trade real money.
          </p>
        </div>

        <nav aria-label="Platform tools">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Platform Tools</p>
          <ul className="mt-5 space-y-3">
            {toolLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Quick Links</p>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.name}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">Legal</p>
          <ul className="mt-5 space-y-3">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/60">© 2026 Syntek AI. All rights reserved.</p>
          <p className="max-w-2xl text-xs leading-relaxed text-white/60">
            Risk warning: trading involves substantial risk and you can lose part or all of your capital. Syntek AI
            tools provide information and educational content only, not financial advice. Past performance never
            guarantees future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
