import Reveal from "@/components/Reveal";
import IsoBoard from "@/components/IsoBoard";
import { IconShield, IconLock, IconCheck } from "@/components/icons";

const checks = [
  {
    icon: IconLock,
    title: "Encrypted End To End",
    text: "Your connection and your data are encrypted in transit and at rest, so your activity stays private.",
  },
  {
    icon: IconShield,
    title: "Your Data Is Not For Sale",
    text: "We don't sell or rent your information to anyone. Not advertisers, not partners, not ever.",
  },
  {
    icon: IconCheck,
    title: "You Stay In Control",
    text: "Download or delete your data whenever you want. It's yours, not ours.",
  },
  {
    icon: IconShield,
    title: "Honest Risk Warnings",
    text: "Clear risk disclosures live on every tool, so you never trade blind.",
  },
];


export default function Security() {
  return (
    <section id="security" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-black py-24 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow text-signal">
              <span className="pad" />
              <span className="h-px w-8 bg-brand-600" />
              Security And Trust
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              Your Money And Data Stay Protected
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              Trading is stressful enough. Security is one thing you should never have to think about, so we made it
              boring and airtight.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {checks.map((c, i) => (
              <Reveal key={c.title} delay={i * 90} className="h-full">
                <div className="chip-card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-600 bg-brand-600/15 text-white">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150}>
          <IsoBoard
            title="SAFE"
            sub="SECURE"
            icon={<IconLock className="h-full w-full" />}
            nodes={[
              { label: "Connection", value: "TLS 1.3" },
              { label: "Data At Rest", value: "AES 256" },
              { label: "Two Factor", value: "On" },
              { label: "Sharing", value: "None" },
              { label: "Your Data", value: "Yours" },
              { label: "Risk Warnings", value: "Honest" },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
