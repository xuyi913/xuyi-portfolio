"use client";

import { AnimatePresence, motion } from "framer-motion";

/**
 * Soft ambient blobs — 5–6 discs with heavy blur + screen blend,
 * colors pulled from the active cover palette.
 */
const BLOBS = [
  { size: 320, x: -150, y: -80, opacity: 0.42, blur: 64, drift: 18, dur: 8.5 },
  { size: 280, x: 140, y: 50, opacity: 0.38, blur: 56, drift: 22, dur: 9.2 },
  { size: 240, x: -100, y: 120, opacity: 0.36, blur: 48, drift: 16, dur: 7.4 },
  { size: 200, x: 160, y: -110, opacity: 0.34, blur: 52, drift: 20, dur: 8.8 },
  { size: 260, x: 20, y: 140, opacity: 0.32, blur: 72, drift: 14, dur: 10.1 },
  { size: 180, x: -200, y: 10, opacity: 0.4, blur: 44, drift: 19, dur: 7.8 },
] as const;

interface AlbumGlowOrbsProps {
  active: boolean;
  /** Dominant accent colors from the cover (1–4). */
  colors: string[];
  /** @deprecated Prefer `colors`. Kept for single-color call sites. */
  color?: string;
  pulse?: number;
}

export function AlbumGlowOrbs({
  active,
  colors,
  color,
  pulse = 0,
}: AlbumGlowOrbsProps) {
  const palette =
    colors.length > 0 ? colors : color ? [color] : ["#d99a5b"];

  return (
    <AnimatePresence mode="wait">
      {active ? (
        <motion.div
          key={palette.join("-")}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 overflow-visible"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ mixBlendMode: "screen" }}
        >
          {BLOBS.map((blob, i) => {
            const tint = palette[i % palette.length];
            const pulseScale = 1 + pulse * (0.04 + (i % 3) * 0.015);
            return (
              <motion.span
                key={`${tint}-${i}`}
                className="absolute left-1/2 top-1/2 rounded-full will-change-transform"
                style={{
                  width: blob.size,
                  height: blob.size,
                  marginLeft: -blob.size / 2,
                  marginTop: -blob.size / 2,
                  background: `radial-gradient(circle at 42% 38%, ${tint} 0%, ${tint}cc 38%, ${tint}66 62%, transparent 76%)`,
                  opacity: blob.opacity,
                  filter: `blur(${blob.blur}px)`,
                  mixBlendMode: "screen",
                }}
                initial={{
                  opacity: 0,
                  scale: 0.55,
                  x: blob.x,
                  y: blob.y,
                }}
                animate={{
                  opacity: blob.opacity,
                  scale: pulseScale,
                  x: [
                    blob.x,
                    blob.x + blob.drift,
                    blob.x - blob.drift * 0.55,
                    blob.x,
                  ],
                  y: [
                    blob.y,
                    blob.y - blob.drift * 0.8,
                    blob.y + blob.drift * 0.45,
                    blob.y,
                  ],
                }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{
                  opacity: { duration: 0.8, ease: "easeOut", delay: i * 0.05 },
                  scale: { duration: 0.8, ease: "easeOut", delay: i * 0.05 },
                  x: {
                    duration: blob.dur,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                  },
                  y: {
                    duration: blob.dur * 1.12,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                  },
                }}
              />
            );
          })}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
