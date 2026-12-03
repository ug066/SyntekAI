"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./HeroChip.module.css";

/* Board is 560 × 560. Chip sits in the middle (195 → 365). Every trace starts at the chip edge. */
const traces = [
  { d: "M250 195 V130 L190 70 V40", end: [190, 40], label: "BTC", change: "+2.41%" },
  { d: "M310 195 V110 L370 50 H430", end: [430, 50], label: "ETH", change: "+1.82%" },
  { d: "M365 255 H430 L470 215 H520", end: [520, 215], label: "GOLD", change: "+0.31%" },
  { d: "M365 315 H470 L520 365 V420", end: [520, 420], label: "USD", change: "-0.18%" },
  { d: "M305 365 V450 L365 510 H420", end: [420, 510], label: "AAPL", change: "+0.94%" },
  { d: "M245 365 V470 L220 495 V530", end: [220, 530], label: "S&P 500", change: "+0.62%" },
  { d: "M195 310 H110 L60 360 V430", end: [60, 430], label: "EUR", change: "+0.09%" },
  { d: "M195 245 H120 L70 195 V130", end: [70, 130], label: "OIL", change: "+1.14%" },
];

/* Short decorative traces without labels */
const minor = [
  "M280 195 V150 L300 130 V95",
  "M365 285 H420 L445 310 H490",
  "M275 365 V420 L255 440",
  "M195 280 H150 L130 260",
  "M220 195 V165",
  "M340 365 V395",
];

/* Pins around the chip */
const pins: [number, number, number, number][] = [];
for (let i = 0; i < 9; i++) {
  const p = 207 + i * 18;
  pins.push([p - 3, 183, 6, 12], [p - 3, 365, 6, 12], [183, p - 3, 12, 6], [365, p - 3, 12, 6]);
}

function vars(v: Record<string, string | number>) {
  return v as CSSProperties;
}

export default function HeroChip() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // pause the data-flow dots when the hero is off-screen
    const io = new IntersectionObserver(([entry]) => {
      root.dataset.paused = entry.isIntersecting ? "false" : "true";
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <div className={styles.stage}>
        <div className={styles.rig}>
          <div className={styles.float}>
            <div className={styles.board}>
              <svg className={styles.circuit} viewBox="0 0 560 560">
                <rect x="1" y="1" width="558" height="558" rx="28" className={styles.plate} />

                {minor.map((d, i) => (
                  <path key={d} d={d} pathLength={100} className={styles.minor} style={vars({ "--i": i })} />
                ))}

                {traces.map((t, i) => (
                  <g key={t.label}>
                    <path d={t.d} pathLength={100} className={styles.trace} style={vars({ "--i": i })} />
                    <path
                      d={t.d}
                      pathLength={100}
                      className={styles.pulse}
                      style={vars({ "--dur": `${2.6 + (i % 3) * 0.7}s`, "--delay": `${1.6 + i * 0.35}s` })}
                    />
                    <circle cx={t.end[0]} cy={t.end[1]} r="7" className={styles.pad} />
                    <circle cx={t.end[0]} cy={t.end[1]} r="2.5" className={styles.padCore} />
                  </g>
                ))}

                {pins.map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" className={styles.pin} />
                ))}

                <rect x="185" y="185" width="190" height="190" rx="14" className={styles.chipShadow} />
              </svg>

              {/* Raised 3D chip */}
              <div className={styles.chipAnchor}>
                <div className={styles.chip}>
                  <div className={`${styles.face} ${styles.top}`}>
                    <div className={styles.die}>
                      <span className={styles.ai}>AI</span>
                      <span className={styles.brand}>SYNTEK</span>
                    </div>
                    <span className={styles.dot} />
                  </div>
                  <div className={`${styles.face} ${styles.side} ${styles.north}`} />
                  <div className={`${styles.face} ${styles.side} ${styles.south}`} />
                  <div className={`${styles.face} ${styles.sideY} ${styles.east}`} />
                  <div className={`${styles.face} ${styles.sideY} ${styles.west}`} />
                </div>
              </div>

              {/* Market labels, always facing the viewer */}
              {traces.map((t, i) => (
                <div
                  key={t.label}
                  className={styles.labelAnchor}
                  style={vars({ "--x": `${t.end[0]}px`, "--y": `${t.end[1]}px` })}
                >
                  <div className={styles.label} style={vars({ "--delay": `${1 + i * 0.08}s` })}>
                    <span className={styles.sq} />
                    <span className={styles.ticker}>{t.label}</span>
                    <span className={styles.change}>{t.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
