"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";

interface AmbientBackgroundProps {
  accent?: string;
  pulse?: number;
}

export function AmbientBackground({
  accent = "#C86E72",
  pulse = 0,
}: AmbientBackgroundProps) {
  const glow = useSpring(1, { stiffness: 80, damping: 18 });

  useEffect(() => {
    glow.set(1 + pulse * 0.55);
  }, [pulse, glow]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Clustered bokeh behind the stage — reference music player look */}
      <motion.div
        className="absolute left-1/2 top-[42%] h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2"
        style={{ scale: glow }}
      >
        <motion.div
          className="absolute left-[8%] top-[12%] h-[58%] w-[58%] rounded-full blur-[70px]"
          style={{
            background: `radial-gradient(circle, ${accent}cc 0%, ${accent}55 35%, transparent 70%)`,
          }}
          animate={{ x: [0, 36, -20, 0], y: [0, 28, -12, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[2%] top-[18%] h-[52%] w-[52%] rounded-full blur-[80px] opacity-90"
          style={{
            background:
              "radial-gradient(circle, rgba(232,160,168,0.85) 0%, rgba(200,110,114,0.35) 40%, transparent 72%)",
          }}
          animate={{ x: [0, -40, 24, 0], y: [0, 20, -30, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[6%] left-[22%] h-[48%] w-[48%] rounded-full blur-[90px] opacity-80"
          style={{
            background: `radial-gradient(circle, ${accent}99 0%, rgba(90,30,40,0.45) 45%, transparent 72%)`,
          }}
          animate={{ x: [0, 28, -18, 0], y: [0, -34, 16, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[38%] top-[28%] h-[36%] w-[36%] rounded-full blur-[60px] opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(242,231,213,0.28) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 0.92, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(5,5,5,0.35)_55%,#050505_92%)]" />

      {/* Film grain */}
      <div className="film-grain absolute inset-0 opacity-[0.14] mix-blend-overlay" />
    </div>
  );
}
