"use client";

import { useEffect, useState } from "react";

type Row = {
  s: string;
  p: number;
  c: number;
  spark: number[];
};

const initial: Row[] = [
  { s: "BTC/USD", p: 97412.5, c: 2.41, spark: [22, 25, 24, 28, 27, 31, 30, 34, 33, 37, 36, 40] },
  { s: "ETH/USD", p: 3608.2, c: 1.82, spark: [30, 29, 32, 31, 34, 33, 36, 35, 38, 37, 40, 41] },
  { s: "SOL/USD", p: 241.6, c: 4.12, spark: [20, 23, 22, 26, 28, 27, 31, 33, 32, 36, 38, 42] },
  { s: "XAU/USD", p: 2649.4, c: 0.31, spark: [33, 34, 32, 33, 35, 34, 35, 36, 35, 37, 36, 37] },
  { s: "EUR/USD", p: 1.0524, c: -0.18, spark: [38, 37, 38, 36, 37, 35, 36, 34, 35, 33, 34, 33] },
  { s: "S&P 500", p: 6048.1, c: 0.62, spark: [28, 29, 30, 29, 31, 32, 31, 33, 32, 34, 33, 35] },
  { s: "AAPL", p: 234.5, c: 0.94, spark: [30, 31, 30, 32, 33, 32, 34, 33, 35, 36, 35, 37] },
  { s: "TSLA", p: 351.9, c: -1.21, spark: [40, 39, 40, 37, 38, 35, 36, 33, 34, 32, 31, 30] },
  { s: "GBP/USD", p: 1.2712, c: 0.09, spark: [35, 34, 35, 36, 35, 36, 37, 36, 37, 36, 37, 36] },
];

function sparkPath(data: number[]) {
  const w = 120;
  const h = 36;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - ((v - min) / (max - min || 1)) * (h - 6) - 3,
  ]);
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return d;
}

function Spark({ data, up }: { data: number[]; up: boolean }) {
  const color = up ? "#7ec0b3" : "#f87171";
  return (
    <svg width="120" height="36" viewBox="0 0 120 36" fill="none" aria-hidden="true">
      <path d={sparkPath(data)} stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle
        cx="120"
        cy={36 - ((data[data.length - 1] - Math.min(...data)) / (Math.max(...data) - Math.min(...data) || 1)) * 30 - 3}
        r="2.5"
        fill={color}
      />
    </svg>
  );
}

export default function MarketTable() {
  const [rows, setRows] = useState<Row[]>(initial);

  useEffect(() => {
    const id = setInterval(() => {
      setRows((prev) =>
        prev.map((r) => ({
          ...r,
          p: +(r.p * (1 + (Math.random() - 0.5) * 0.0008)).toFixed(4),
        }))
      );
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="hidden grid-cols-[1.2fr_1fr_0.8fr_auto] gap-4 border-b border-white/10 px-5 pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 md:grid">
        <span>Instrument</span>
        <span>Last Price</span>
        <span>24h Change</span>
        <span className="text-right">Trend</span>
      </div>
      <div>
        {rows.map((r) => {
          const up = r.c >= 0;
          return (
            <div
              key={r.s}
              className="grid grid-cols-[1.2fr_1fr_0.8fr_auto] items-center gap-4 border-b border-white/10 px-5 py-4 transition-colors last:border-b-0 hover:bg-white/[0.03]"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-white">
                <span className={`h-2 w-2 rounded-full ${up ? "bg-signal" : "bg-red-400"}`} />
                {r.s}
              </span>
              <span className="text-sm tabular-nums text-white/85">{r.p.toLocaleString(undefined, { maximumFractionDigits: 4 })}</span>
              <span className={`text-sm font-medium tabular-nums ${up ? "text-signal" : "text-red-400"}`}>
                {up ? "+" : ""}
                {r.c.toFixed(2)}%
              </span>
              <span className="hidden md:block">
                <Spark data={r.spark} up={up} />
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-white/40">
        Sample data shown for preview purposes. Live market feeds may vary by region and provider.
      </p>
    </div>
  );
}
