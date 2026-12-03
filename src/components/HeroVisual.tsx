const line =
  "M0 300 C 60 292, 90 260, 130 262 C 170 264, 190 296, 230 292 C 270 288, 290 226, 330 224 C 370 222, 390 196, 430 186 C 470 176, 500 150, 560 128";

const area = `${line} L 560 420 L 0 420 Z`;

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      <div className="relative rounded-3xl border border-white/10 bg-brand-950/60 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-signal animate-pulse-soft" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">BTC/USD · 4h</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-signal/15 px-3 py-1 text-signal">Uptrend</span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-white/70">AI Reading Live</span>
          </div>
        </div>

        <svg viewBox="0 0 560 420" className="w-full" role="img" aria-label="Animated market chart with an upward trend">
          <defs>
            <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1b6156" />
              <stop offset="60%" stopColor="#4f9c89" />
              <stop offset="100%" stopColor="#7ec0b3" />
            </linearGradient>
            <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7ec0b3" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7ec0b3" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[60, 130, 200, 270, 340].map((y) => (
            <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          {[70, 140, 210, 280, 350, 420, 490].map((x) => (
            <line key={x} x1={x} y1="40" x2={x} y2="420" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}

          <path d={area} fill="url(#heroArea)" />
          <path d={line} fill="none" stroke="url(#heroLine)" strokeWidth="3" strokeLinecap="round" className="animate-draw" />

          <line x1="430" y1="40" x2="430" y2="420" stroke="#7ec0b3" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="5 6" />
          <text x="442" y="56" fill="#7ec0b3" fontSize="15" fontWeight="600" fontFamily="inherit">
            AI entry zone
          </text>

          <circle cx="560" cy="128" r="6" fill="#7ec0b3" className="animate-pulse-soft" />
          <circle cx="560" cy="128" r="12" fill="#7ec0b3" opacity="0.25" className="animate-pulse-soft" />
        </svg>

        <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Trend</p>
            <p className="mt-1 text-sm font-bold text-signal">Strong Up</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Momentum</p>
            <p className="mt-1 text-sm font-bold text-white">Rising</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Risk Level</p>
            <p className="mt-1 text-sm font-bold text-white">Planned</p>
          </div>
        </div>
      </div>

      <div className="animate-floaty absolute -left-3 top-16 hidden rounded-full border border-white/15 bg-ink/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:block md:-left-10">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
        Support level held
      </div>
      <div
        className="animate-floaty absolute -right-3 top-40 hidden rounded-full border border-white/15 bg-ink/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:block md:-right-8"
        style={{ animationDelay: "1.4s" }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-red-400 align-middle" />
        Stop planned below
      </div>
      <div
        className="animate-floaty absolute -bottom-4 right-10 hidden rounded-full border border-white/15 bg-ink/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md md:block"
        style={{ animationDelay: "2.6s" }}
      >
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-brand-300 align-middle" />
        Volume rising
      </div>
    </div>
  );
}
