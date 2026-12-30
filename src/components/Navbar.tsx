"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconChevron, IconMenu, IconX } from "@/components/icons";

const tools = [
  { name: "AI Market Analysis", href: "/ai-market-analysis", blurb: "Read market conditions in plain words" },
  { name: "AI Chart Analysis", href: "/ai-chart-analysis", blurb: "Spot patterns and trends faster" },
  { name: "Paper Trading Simulator", href: "/paper-trading-simulator", blurb: "Practice with virtual funds" },
  { name: "Strategy Builder", href: "/strategy-builder", blurb: "Build your rules without code" },
  { name: "Risk Management", href: "/risk-management", blurb: "Plan the downside first" },
  { name: "AI Trading Signals", href: "/ai-trading-signals", blurb: "Ideas with reasons, not promises" },
  { name: "Backtesting", href: "/backtesting", blurb: "Test ideas on market history" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-black/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link
          href="/"
          className="flex items-center"
          aria-label="Syntek AI home page"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- direct load keeps the logo (LCP) off the image optimizer chain */}
          <img
            src="/Syntek-Ai-Logo.webp"
            alt="Syntek AI logo"
            width={140}
            height={40}
            fetchPriority="high"
            decoding="async"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
              aria-expanded={toolsOpen}
            >
              Tools
              <IconChevron className={`h-3.5 w-3.5 transition-transform duration-300 ${toolsOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-4 transition-all duration-200 ${
                toolsOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="chip-card p-2 shadow-2xl shadow-black/60">
                {tools.map((t) => (
                  <Link
                    key={t.href}
                    href={t.href}
                    onClick={() => setToolsOpen(false)}
                    className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-white/5"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-white">{t.name}</span>
                      <span className="block text-xs text-white/50">{t.blurb}</span>
                    </span>
                    <span className="text-white/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/#how-it-works" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            How It Works
          </Link>
          <Link href="/#live-market" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            Live Markets
          </Link>
          <Link href="/#reviews" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            Reviews
          </Link>
          <Link href="/#faq" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            FAQ
          </Link>
          <Link href="/contact" className="text-sm font-medium text-white/80 transition-colors hover:text-white">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/#signup" className="btn-signal hidden !px-5 !py-2.5 sm:inline-flex">
            Start Free
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black lg:hidden">
          <div className="container-x max-h-[calc(100vh-72px)] overflow-y-auto py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <Link href="/#how-it-works" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5">
                How It Works
              </Link>
              <Link href="/#live-market" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5">
                Live Markets
              </Link>
              <Link href="/#reviews" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5">
                Reviews
              </Link>
              <Link href="/#faq" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5">
                FAQ
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5">
                Contact
              </Link>
            </nav>
            <p className="mt-6 px-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/40">Platform Tools</p>
            <nav className="mt-2 flex flex-col gap-1" aria-label="Platform tools">
              {tools.map((t) => (
                <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white">
                  {t.name}
                </Link>
              ))}
            </nav>
            <Link href="/#signup" onClick={() => setOpen(false)} className="btn-signal mt-6 w-full">
              Start Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
