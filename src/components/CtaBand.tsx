import Link from "next/link";
import Reveal from "@/components/Reveal";

type CtaBandProps = {
  title: string;
  sub: string;
  ctaText: string;
  ctaHref?: string;
  note?: string;
};

export default function CtaBand({ title, sub, ctaText, ctaHref = "/#start", note }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 lg:py-24">
      <div className="absolute left-1/2 top-1/2 h-[320px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/12 blur-[130px]" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">{sub}</p>
            <Link href={ctaHref} className="btn-signal mt-8">
              {ctaText}
            </Link>
            {note && <p className="mt-6 text-xs leading-relaxed text-white/40">{note}</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
