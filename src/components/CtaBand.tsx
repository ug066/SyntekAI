import Link from "next/link";
import Reveal from "@/components/Reveal";

type CtaBandProps = {
  title: string;
  sub: string;
  ctaText: string;
  ctaHref?: string;
  note?: string;
};

export default function CtaBand({ title, sub, ctaText, ctaHref = "/#signup", note }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-24">
      <div className="container-x relative">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[28px] bg-brand-600 px-6 py-14 text-center sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.35) 1px, transparent 1.4px)", backgroundSize: "26px 26px" }}
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">{sub}</p>
            <Link
              href={ctaHref}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              {ctaText}
            </Link>
            {note && <p className="mt-6 text-xs leading-relaxed text-white/65">{note}</p>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
