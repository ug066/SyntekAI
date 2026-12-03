"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./HeroContainers.module.css";

type Tone = "steel" | "accent" | "dark";

const containers: {
  label: string;
  code: string;
  x: number;
  y: number;
  z: number;
  ry: number;
  tone: Tone;
}[] = [
  { label: "USD", code: "STK 4021 · FX", x: 26, y: -262, z: -20, ry: -24, tone: "steel" },
  { label: "GOLD", code: "STK 7710 · XAU", x: -46, y: -128, z: 30, ry: -6, tone: "accent" },
  { label: "BTC", code: "STK 0009 · CRYPTO", x: 40, y: 6, z: -10, ry: -36, tone: "dark" },
  { label: "AAPL", code: "STK 2604 · NASDAQ", x: -28, y: 140, z: 20, ry: -16, tone: "steel" },
  { label: "ETH", code: "STK 1880 · CRYPTO", x: 30, y: 274, z: 0, ry: -30, tone: "dark" },
];

const dust = [
  [12, 78, 0], [24, 30, 2.1], [36, 64, 4.3], [48, 18, 1.2], [58, 86, 3.4],
  [66, 44, 5.6], [74, 70, 0.8], [82, 26, 2.9], [90, 58, 4.9], [8, 48, 6.2],
  [30, 92, 3.1], [70, 12, 1.7], [52, 52, 5.1], [94, 82, 0.4],
];

function vars(v: Record<string, string | number>) {
  return v as CSSProperties;
}

export default function HeroContainers() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0;
    let raf = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      root.style.setProperty("--mx", cx.toFixed(4));
      root.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      root.dataset.paused = visible ? "false" : "true";
    });
    io.observe(root);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <div className={styles.stage}>
        <div className={styles.glow} />
        <div className={styles.glowWarm} />
        <div className={styles.floorShadow} />

        <div className={styles.rig}>
          <div className={styles.sway}>
            {containers.map((c, i) => (
              <div
                key={c.label}
                className={styles.slot}
                style={vars({ "--x": `${c.x}px`, "--y": `${c.y}px`, "--z": `${c.z}px`, "--ry": `${c.ry}deg` })}
              >
                <div
                  className={styles.enter}
                  style={vars({ "--enter-delay": `${(containers.length - 1 - i) * 0.11}s` })}
                >
                  <div
                    className={styles.float}
                    style={vars({ "--dur": `${6.5 + i * 0.9}s`, "--float-delay": `${-i * 1.3}s` })}
                  >
                    <div className={`${styles.box} ${styles[c.tone]}`}>
                      <div className={`${styles.face} ${styles.front}`}>
                        <span className={styles.code}>{c.code}</span>
                        <span className={styles.label}>{c.label}</span>
                        <span className={styles.plate} />
                      </div>
                      <div className={`${styles.face} ${styles.back}`} />
                      <div className={`${styles.face} ${styles.side} ${styles.right}`}>
                        <span className={styles.seam} />
                      </div>
                      <div className={`${styles.face} ${styles.side} ${styles.left}`} />
                      <div className={`${styles.face} ${styles.top}`} />
                      <div className={`${styles.face} ${styles.bottom}`} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.orbWrap}>
          <div className={styles.orb} />
        </div>
        <div className={styles.orbSmallWrap}>
          <div className={styles.orbSmall} />
        </div>

        <div className={`${styles.chip} ${styles.chipA}`}>
          <span className={styles.chipDot} />
          <span className={styles.chipLabel}>BTC/USD</span>
          <span className={styles.chipUp}>▲ 2.41%</span>
        </div>
        <div className={`${styles.chip} ${styles.chipB}`}>
          <span className={styles.chipDot} />
          <span className={styles.chipLabel}>AI Signal</span>
          <span className={styles.chipStrong}>Gold · Bullish</span>
        </div>

        <div className={styles.dust}>
          {dust.map(([left, top, delay], i) => (
            <span
              key={i}
              style={vars({ left: `${left}%`, top: `${top}%`, "--d": `${delay}s`, "--s": `${2 + (i % 3)}px` })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
