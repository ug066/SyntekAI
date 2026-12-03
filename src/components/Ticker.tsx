const items = [
  { s: "BTC/USD", p: "97,412", c: "+2.41%", up: true },
  { s: "ETH/USD", p: "3,608", c: "+1.82%", up: true },
  { s: "SOL/USD", p: "241.6", c: "+4.12%", up: true },
  { s: "XAU/USD", p: "2,649", c: "+0.31%", up: true },
  { s: "EUR/USD", p: "1.0524", c: "-0.18%", up: false },
  { s: "S&P 500", p: "6,048", c: "+0.62%", up: true },
  { s: "AAPL", p: "234.5", c: "+0.94%", up: true },
  { s: "TSLA", p: "351.9", c: "-1.21%", up: false },
  { s: "GBP/USD", p: "1.2712", c: "+0.09%", up: true },
  { s: "DOGE/USD", p: "0.4241", c: "+5.63%", up: true },
  { s: "BNB/USD", p: "712.3", c: "+1.14%", up: true },
  { s: "NQ 100", p: "21,470", c: "-0.42%", up: false },
];

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((it) => (
        <div key={it.s} className="flex items-center gap-3 border-r border-white/10 px-7 py-3.5">
          <span className="text-sm font-semibold text-white">{it.s}</span>
          <span className="text-sm tabular-nums text-white/70">{it.p}</span>
          <span className={`text-sm font-medium tabular-nums ${it.up ? "text-signal" : "text-red-400"}`}>
            {it.up ? "▲" : "▼"} {it.c}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="border-y border-white/10 bg-ink/70">
      <div className="container-x flex items-center gap-4">
        <span className="hidden shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-soft" />
          Sample Market Data
        </span>
        <div className="marquee-track relative flex-1 overflow-hidden">
          <div className="animate-marquee flex w-max">
            <TickerRow />
            <TickerRow />
          </div>
        </div>
      </div>
    </div>
  );
}
