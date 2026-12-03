import Reveal from "@/components/Reveal";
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

const terminalLines = [
  { label: "connection", value: "encrypted · TLS 1.3", ok: true },
  { label: "data at rest", value: "AES 256", ok: true },
  { label: "two factor", value: "enabled", ok: true },
  { label: "third party sharing", value: "none", ok: true },
];

export default function Security() {
  return (
    <section id="security" className="scroll-mt-20 bg-white py-24 text-brand-950 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow text-brand-600">
              <span className="h-px w-8 bg-brand-600" />
              Security And Trust
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              Your Money And Data Stay Protected
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-brand-900/65 sm:text-base">
              Trading is stressful enough. Security is one thing you should never have to think about, so we made it
              boring and airtight.
            </p>
          </Reveal>

          <div className="mt-10 space-y-8">
            {checks.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-600/10 text-brand-600">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold sm:text-lg">{c.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-brand-900/65">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150}>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-brand-600/15 to-signal/15 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-3xl border border-white/10 bg-brand-950 p-8 shadow-2xl shadow-brand-950/40 sm:p-10">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-signal/15 text-signal">
                  <IconShield className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Syntek Security Check</p>
                  <p className="text-xs text-white/50">Last verified just now</p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {terminalLines.map((l) => (
                  <div key={l.label} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                    <span className="flex items-center gap-3 text-sm text-white/60">
                      <span className="h-2 w-2 rounded-full bg-signal" />
                      {l.label}
                    </span>
                    <span className="text-sm font-semibold text-white">{l.value}</span>
                  </div>
                ))}
              </div>

              <p className="mt-7 rounded-2xl bg-signal/10 px-5 py-4 text-xs leading-relaxed text-signal">
                Your account is protected, your data is private, and our risk disclosures are honest. That's the whole
                deal.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
