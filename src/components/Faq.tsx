"use client";

import { useState } from "react";
import { IconPlus } from "@/components/icons";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, tone = "light" }: { items: FaqItem[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const dark = tone === "dark";

  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-brand-900/10 border-y border-brand-900/10"}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span
                className={`text-base font-semibold transition-colors md:text-lg ${
                  isOpen ? (dark ? "text-signal" : "text-brand-600") : dark ? "text-white" : "text-brand-950"
                }`}
              >
                {item.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-brand-600 bg-brand-600 text-white"
                    : dark
                      ? "border-white/20 text-white"
                      : "border-brand-900/20 text-brand-900"
                }`}
              >
                <IconPlus />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className={`max-w-2xl pb-5 text-sm leading-relaxed md:text-base ${dark ? "text-white/60" : "text-brand-900/70"}`}>
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
