"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { motion } from "framer-motion";

interface PlayerControlsProps {
  isPlaying?: boolean;
  accent?: string;
  pulse?: number;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay?: () => void;
}

export function PlayerControls({
  isPlaying = false,
  accent = "#E10600",
  pulse = 0,
  onPrev,
  onNext,
  onTogglePlay,
}: PlayerControlsProps) {
  return (
    <div className="flex items-center justify-center gap-8 md:gap-11">
      <motion.button
        type="button"
        aria-label="Previous album"
        onClick={onPrev}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="btn-glow text-primary/75 transition-colors hover:text-primary"
      >
        <SkipBack className="h-7 w-7 fill-current" strokeWidth={1.2} />
      </motion.button>

      <motion.button
        type="button"
        aria-label={isPlaying ? "Pause glow" : "Play glow"}
        onClick={onTogglePlay}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.93 }}
        animate={{
          boxShadow: isPlaying
            ? `0 0 ${18 + pulse * 28}px ${accent}88, 0 0 ${40 + pulse * 40}px ${accent}33`
            : `0 0 0px transparent`,
        }}
        className="btn-glow flex h-[68px] w-[68px] items-center justify-center rounded-full border border-primary/40 text-primary transition-colors hover:border-primary/75 hover:bg-white/[0.04]"
        style={{
          borderColor: isPlaying
            ? `color-mix(in srgb, ${accent} 70%, white)`
            : undefined,
        }}
      >
        {isPlaying ? (
          <Pause className="h-6 w-6 fill-current" strokeWidth={1.2} />
        ) : (
          <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.2} />
        )}
      </motion.button>

      <motion.button
        type="button"
        aria-label="Next album"
        onClick={onNext}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="btn-glow text-primary/75 transition-colors hover:text-primary"
      >
        <SkipForward className="h-7 w-7 fill-current" strokeWidth={1.2} />
      </motion.button>
    </div>
  );
}
