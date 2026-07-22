"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { albums } from "@/data/albums";
import { AlbumCarousel } from "@/components/AlbumCarousel";
import { AlbumCard } from "@/components/AlbumCard";
import { AlbumGlowOrbs } from "@/components/AlbumGlowOrbs";
import { PlayerControls } from "@/components/PlayerControls";
import { usePulse } from "@/hooks/usePulse";
import { useCoverPalette } from "@/hooks/useCoverPalette";
import { Section } from "@/components/ui/Section";
import { SwipeHint, ClickHint } from "@/components/ui/SwipeHint";
import { ProgressDots } from "@/components/ui/ProgressDots";

export function StoryAlbums() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardOpen, setCardOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const pulse = usePulse(isPlaying);
  const active = albums[activeIndex];
  const palette = useCoverPalette(active.cover, active.accent);

  const goPrev = useCallback(() => {
    setCardOpen(false);
    setActiveIndex((i) => (i - 1 + albums.length) % albums.length);
  }, []);

  const goNext = useCallback(() => {
    setCardOpen(false);
    setActiveIndex((i) => (i + 1) % albums.length);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((v) => !v);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCardOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Section
      id="albums"
      title="My Story in Albums"
      subtitle="Four albums. One playlist of who I am and what I've built."
      className="relative !overflow-visible !py-16 md:!py-20"
      headerClassName="!mb-6 md:!mb-8"
    >
      <div className="relative z-[1] -mt-[1cm]">
        {/* Stage: ambient blobs behind covers */}
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[340px] w-full -translate-x-1/2 -translate-y-1/2 sm:h-[400px] md:h-[480px]">
            <AlbumGlowOrbs
              active={isPlaying}
              colors={palette}
              pulse={pulse}
            />
          </div>

          <div className="relative z-[1]">
            <AlbumCarousel
              albums={albums}
              activeIndex={activeIndex}
              cardOpen={cardOpen}
              pulse={pulse}
              onChange={(index) => {
                setCardOpen(false);
                setActiveIndex(index);
                // Clicking a side card to switch album also activates glow
                setIsPlaying(true);
              }}
              onSelect={(index) => {
                setActiveIndex(index);
                setIsPlaying(true);
                window.setTimeout(() => setCardOpen(true), 480);
              }}
            />
          </div>
        </div>

        <div className="-mt-[1cm]">
          <div className="mt-3 flex min-h-[44px] flex-col items-center text-center">
            <AnimatePresence mode="wait">
              <motion.h3
                key={active.id}
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                className="font-display text-[clamp(1.8rem,5vw,3rem)] font-bold tracking-tight text-primary"
              >
                {active.title}
              </motion.h3>
            </AnimatePresence>
            {/* Rule ②: swipe + click as two separate hint lines */}
            <SwipeHint className="!mt-2" />
            <ClickHint className="!mt-1.5" />
          </div>

          <div className="mt-4 flex justify-center">
            <PlayerControls
              isPlaying={isPlaying}
              accent={palette[0] ?? active.accent}
              pulse={pulse}
              onPrev={goPrev}
              onNext={goNext}
              onTogglePlay={togglePlay}
            />
          </div>

          {/* Rule ③: progress dots replace numeric 01 / 04 */}
          <ProgressDots
            className="mt-5"
            count={albums.length}
            activeIndex={activeIndex}
            onSelect={(index) => {
              setCardOpen(false);
              setActiveIndex(index);
              setIsPlaying(true);
            }}
          />
        </div>
      </div>

      <AlbumCard
        album={active}
        open={cardOpen}
        onClose={() => setCardOpen(false)}
      />
    </Section>
  );
}
