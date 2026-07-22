"use client";

import { useEffect, useRef, useState } from "react";

/** Simulated frequency pulse for reactive visuals when "playing". */
export function usePulse(active: boolean) {
  const [pulse, setPulse] = useState(0);
  const raf = useRef<number | null>(null);
  const t0 = useRef(0);

  useEffect(() => {
    if (!active) {
      setPulse(0);
      if (raf.current) cancelAnimationFrame(raf.current);
      return;
    }

    t0.current = performance.now();
    const tick = (now: number) => {
      const t = (now - t0.current) / 1000;
      // Layered fake bass / mid / high for organic motion
      const bass = Math.sin(t * 2.2) * 0.5 + 0.5;
      const mid = Math.sin(t * 5.1 + 1.2) * 0.5 + 0.5;
      const hit = Math.pow(Math.max(0, Math.sin(t * 3.4)), 8);
      setPulse(bass * 0.45 + mid * 0.25 + hit * 0.35);
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [active]);

  return pulse;
}
