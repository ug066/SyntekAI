import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Syntek AI privacy policy. We explain what data we collect, how we use it, and the rights you have over your information.",
  alternates: { canonical: "https://official-syntekai.com/privacy-policy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Information We Collect",
    body: "When you create an account, we collect the basics: your name, email address, and login details. While you use the platform, we collect account activity such as saved strategies, watchlists, simulator stats, and preference settings.",
  },
  {
    h: "2. How We Use Your Information",
    body: "We use your information to run your account, show your saved data, improve the platform, and keep it secure. We may send service messages about your account. Marketing emails are always optional and easy to turn off.",
  },
  {
    h: "3. Cookies And Tracking",
    body: "We use cookies and similar technologies for essential functions, remembering your preferences, and understanding how the platform is used in aggregate. You can control cookies through your browser settings.",
  },
  {
    h: "4. Third Party Services",
    body: "We work with trusted service providers for hosting, analytics, and market data. They only process data on our instructions and under contract. We do not sell your personal information to anyone, ever.",
  },
  {
    h: "5. Data Security",
    body: "Your connection to the platform is encrypted, and your data is encrypted at rest. We support two factor authentication and strongly recommend enabling it. No system is perfectly secure, but we take protecting your data seriously.",
  },
  {
    h: "6. Data Retention",
    body: "We keep your data as long as your account is active, and for a limited period after deletion for legal and security reasons. You can request deletion at any time.",
  },
  {
    h: "7. Your Rights",
    body: "Depending on where you live, you may have rights to access, correct, export, or delete your personal data, and to object to certain processing. To use any of these rights, contact us at support@official-syntekai.com.",
  },
  {
    h: "8. Children's Privacy",
    body: "Syntek AI is not intended for anyone under 18. We do not knowingly collect data from minors. If you believe a minor has provided us data, contact us and we will remove it.",
  },
  {
    h: "9. International Transfers",
    body: "Your data may be processed in countries outside your own, under safeguards designed to protect it. By using the platform, you agree to this transfer.",
  },
  {
    h: "10. Changes To This Policy",
    body: "We will post updates on this page with a new date. Significant changes will be announced inside the platform before they take effect.",
  },
  {
    h: "11. Contact Us",
    body: "Questions about your privacy? Reach us at support@official-syntekai.com and we will get back to you.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        sub="What we collect, why we collect it, and what you can control. Short version: we don't sell your data."
        ctaText="Back To Home"
        ctaHref="/"
      />
      <section className="border-t border-white/10 bg-black py-16 text-white lg:py-20">
        <div className="container-x">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Last Updated: 3 December 2026
            </p>
            <div className="mt-10 max-w-3xl">
              {sections.map((s) => (
                <div key={s.h} className="border-t border-white/10 py-8 first:border-t-0 first:pt-0">
                  <h2 className="text-xl font-bold">{s.h}</h2>
                  <p className="mt-3.5 text-sm leading-relaxed text-white/65 sm:text-base">{s.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
