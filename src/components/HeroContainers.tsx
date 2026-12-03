"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./HeroContainers.module.css";

const containers = [
  { label: "USD", code: "STK 4021 · FX", x: 26, y: -316, z: -20, ry: -24, tone: "black" },
  { label: "GOLD", code: "STK 7710 · XAU", x: -46, y: -158, z: 30, ry: -6, tone: "brand" },
  { label: "BTC", code: "STK 0009 · CRYPTO", x: 40, y: 0, z: -10, ry: -36, tone: "black" },
  { label: "AAPL", code: "STK 2604 · NASDAQ", x: -28, y: 158, z: 20, ry: -16, tone: "brand" },
  { label: "ETH", code: "STK 1880 · CRYPTO", x: 30, y: 316, z: 0, ry: -30, tone: "black" },
] as const;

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

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      root.style.setProperty("--mx", cx.toFixed(3));
      root.style.setProperty("--my", cy.toFixed(3));
      raf = Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      root.dataset.paused = entry.isIntersecting ? "false" : "true";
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
        <div className={styles.rig}>
          {containers.map((c, i) => (
            <div
              key={c.label}
              className={styles.slot}
              style={vars({ "--x": `${c.x}px`, "--y": `${c.y}px`, "--z": `${c.z}px`, "--ry": `${c.ry}deg` })}
            >
              <div className={styles.enter} style={vars({ "--enter-delay": `${(containers.length - 1 - i) * 0.1}s` })}>
                <div className={styles.float} style={vars({ "--dur": `${6.5 + i * 0.9}s`, "--float-delay": `${-i * 1.3}s` })}>
                  <div className={`${styles.box} ${styles[c.tone]}`}>
                    <div className={`${styles.face} ${styles.front}`}>
                      <span className={styles.code}>{c.code}</span>
                      <span className={styles.label}>{c.label}</span>
                    </div>
                    <div className={`${styles.face} ${styles.back}`} />
                    <div className={`${styles.face} ${styles.side} ${styles.right}`} />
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
    </div>
  );
}
