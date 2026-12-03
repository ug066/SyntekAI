import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Syntek AI. Leave your details and our team will contact you to set up your free account.",
  alternates: { canonical: "https://official-syntekai.com/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="pcb-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-x relative grid gap-14 pb-24 pt-36 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-32 lg:pt-44">
        <div>
          <p className="eyebrow text-signal">
            <span className="pad" />
            <span className="h-px w-8 bg-brand-600" />
            Contact Us
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Get In Touch With Syntek AI
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
            Leave your details and our team will contact you to set up your free account.
          </p>
        </div>

        <div className="chip-card p-6 sm:p-9">
          <LeadForm formName="contact-lead-form" heading="Send Us Your Details" submitLabel="Send My Details" />
        </div>
      </div>
    </section>
  );
}
