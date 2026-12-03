import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Terms And Conditions",
  description:
    "Read the terms and conditions for using Syntek AI, the AI trading platform. Clear rules on accounts, acceptable use, disclaimers, and your responsibilities.",
  alternates: { canonical: "https://official-syntekai.com/terms-and-conditions" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Acceptance Of These Terms",
    body: "By creating an account or using Syntek AI, you agree to these terms. If you do not agree, please do not use the platform. We may update these terms from time to time, and continued use after an update means you accept the new version.",
  },
  {
    h: "2. Who Can Use Syntek AI",
    body: "You must be at least 18 years old, or the legal age in your country, to use Syntek AI. You are responsible for following the laws and regulations that apply to you, including any rules about trading in your region.",
  },
  {
    h: "3. Your Account",
    body: "You are responsible for keeping your login details safe and for everything that happens under your account. Use a strong password and enable two factor authentication. Tell us immediately if you believe your account has been accessed by someone else.",
  },
  {
    h: "4. Platform Tools And Educational Purpose",
    body: "Syntek AI provides tools for market analysis, chart analysis, paper trading, strategy building, risk management, signals, and backtesting. These tools exist for educational and informational purposes. They are not a recommendation to buy or sell anything.",
  },
  {
    h: "5. No Financial Advice",
    body: "Nothing on Syntek AI is financial, investment, legal, or tax advice. Content on the platform is general information. Your decisions and their results are your own responsibility. Consider speaking to a licensed professional about your personal situation.",
  },
  {
    h: "6. Acceptable Use",
    body: "You agree not to misuse the platform, attempt to break its security, scrape it at scale, resell access, upload harmful code, or use it for anything illegal. Accounts that abuse the platform may be suspended or closed.",
  },
  {
    h: "7. Intellectual Property",
    body: "The Syntek AI name, logo, design, and content belong to us or our licensors. You may use the platform for your own trading education, but you may not copy or redistribute our content without written permission.",
  },
  {
    h: "8. Third Party Services",
    body: "The platform may link to or rely on third party services such as data providers. We are not responsible for the content, availability, or accuracy of those services. Their own terms apply when you use them.",
  },
  {
    h: "9. Disclaimers",
    body: "The platform is provided on an as is and as available basis. We do not promise that it will be uninterrupted, error free, or that market data will always be accurate or complete. Trading tools do not guarantee any result.",
  },
  {
    h: "10. Limitation Of Liability",
    body: "To the maximum extent allowed by law, Syntek AI is not liable for trading losses, lost profits, or any indirect or consequential damages arising from your use of the platform. You use the tools at your own risk.",
  },
  {
    h: "11. Termination",
    body: "You can stop using Syntek AI and delete your account at any time. We can suspend or close accounts that break these terms or the law. Sections about disclaimers and liability survive termination.",
  },
  {
    h: "12. Changes To These Terms",
    body: "We will post updated terms on this page with a new date. For significant changes, we will show a notice inside the platform before the change takes effect.",
  },
  {
    h: "13. Contact Us",
    body: "Questions about these terms? Reach us at support@official-syntekai.com and we will get back to you.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms And Conditions"
        sub="The plain rules of the road for using Syntek AI. Written to be read, not skipped."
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
