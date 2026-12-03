import type { Metadata } from "next";
import Link from "next/link";
import { IconCheck } from "@/components/icons";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://official-syntekai.com/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink">
      <div className="pcb-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-x relative py-36 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-600 text-white">
          <IconCheck className="h-8 w-8" />
        </span>
        <h1 className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">Thank You</h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/65">
          We have your details. Our team will contact you shortly to set up your account.
        </p>
        <Link href="/" className="btn-signal mt-9">
          Back To Home
        </Link>
      </div>
    </section>
  );
}
