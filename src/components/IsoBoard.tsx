"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./IsoBoard.module.css";

/*
 * Reusable isometric circuit board, same look as the home hero chip.
 * A raised 3D chip sits in the middle; traces run out to market / feature labels.
 * The intro animation plays once when the board scrolls into view, then it stays
 * completely still (no running animation = no CPU/GPU cost). CSS 3D + SVG only.
 */

export type IsoNode = { label: string; value?: string };

type IsoBoardProps = {
  title: string;
  sub: string;
  /** optional icon shown on the chip instead of the title text */
  icon?: ReactNode;
  nodes: IsoNode[];
  size?: "md" | "lg";
  /** play immediately (top-of-page heroes) instead of waiting for scroll */
  eager?: boolean;
};

/* Board is 560 × 560, chip spans 195 → 365. Paths start at the chip edge. */
const slots = [
  { d: "M250 195 V130 L190 70 V40", end: [190, 40] },
  { d: "M310 195 V110 L370 50 H430", end: [430, 50] },
  { d: "M365 255 H430 L470 215 H520", end: [520, 215] },
  { d: "M365 315 H470 L520 365 V420", end: [520, 420] },
  { d: "M305 365 V450 L365 510 H420", end: [420, 510] },
  { d: "M245 365 V470 L220 495 V530", end: [220, 530] },
  { d: "M195 310 H110 L60 360 V430", end: [60, 430] },
  { d: "M195 245 H120 L70 195 V130", end: [70, 130] },
];

/* which slots to use so labels stay evenly spread for any count */
const layouts: Record<number, number[]> = {
  3: [1, 3, 6],
  4: [0, 3, 4, 7],
  5: [0, 2, 3, 5, 7],
  6: [0, 1, 3, 4, 6, 7],
  7: [0, 1, 2, 3, 4, 6, 7],
  8: [0, 1, 2, 3, 4, 5, 6, 7],
};

const minor = [
  "M280 195 V150 L300 130 V95",
  "M365 285 H420 L445 310 H490",
  "M275 365 V420 L255 440",
  "M195 280 H150 L130 260",
  "M220 195 V165",
  "M340 365 V395",
];

const pins: [number, number, number, number][] = [];
for (let i = 0; i < 9; i++) {
  const p = 207 + i * 18;
  pins.push([p - 3, 183, 6, 12], [p - 3, 365, 6, 12], [183, p - 3, 12, 6], [365, p - 3, 12, 6]);
}

function vars(v: Record<string, string | number>) {
  return v as CSSProperties;
}

export default function IsoBoard({ title, sub, icon, nodes, size = "md", eager = false }: IsoBoardProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const list = nodes.slice(0, 8);
  const order = layouts[Math.max(3, list.length)] ?? layouts[8];
  const traces = list.map((n, i) => ({ ...n, ...slots[order[i]] }));
  const titleSize = title.length <= 2 ? 46 : title.length === 3 ? 38 : 28;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (eager) root.dataset.active = "true";

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) root.dataset.active = "true";
        root.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { threshold: 0.2 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [eager]);

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${size === "md" ? styles.md : ""}`}
      data-active="false"
      aria-hidden="true"
    >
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
                    <circle cx={t.end[0]} cy={t.end[1]} r="7" className={styles.pad} />
                    <circle cx={t.end[0]} cy={t.end[1]} r="2.5" className={styles.padCore} />
                  </g>
                ))}

                {pins.map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" className={styles.pin} />
                ))}

                <rect x="185" y="185" width="190" height="190" rx="14" className={styles.chipShadow} />
              </svg>

              <div className={styles.chipAnchor}>
                <div className={styles.chip}>
                  <div className={`${styles.face} ${styles.top}`}>
                    <div className={styles.die}>
                      {icon ? (
                        <span className={styles.icon}>{icon}</span>
                      ) : (
                        <span className={styles.ai} style={vars({ "--title-size": `${titleSize}px` })}>
                          {title}
                        </span>
                      )}
                      <span className={styles.brand}>{sub}</span>
                    </div>
                    <span className={styles.dot} />
                  </div>
                  <div className={`${styles.face} ${styles.side} ${styles.north}`} />
                  <div className={`${styles.face} ${styles.side} ${styles.south}`} />
                  <div className={`${styles.face} ${styles.sideY} ${styles.east}`} />
                  <div className={`${styles.face} ${styles.sideY} ${styles.west}`} />
                </div>
              </div>

              {traces.map((t, i) => (
                <div
                  key={t.label}
                  className={styles.labelAnchor}
                  style={vars({ "--x": `${t.end[0]}px`, "--y": `${t.end[1]}px` })}
                >
                  <div className={styles.label} style={vars({ "--delay": `${1 + i * 0.08}s` })}>
                    <span className={styles.sq} />
                    <span className={styles.ticker}>{t.label}</span>
                    {t.value && <span className={styles.change}>{t.value}</span>}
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
