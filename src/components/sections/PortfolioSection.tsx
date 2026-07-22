"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ClickableIndicator } from "@/components/ui/ClickableIndicator";
import { SwipeHint } from "@/components/ui/SwipeHint";
import {
  PORTFOLIO_PAGE_ASPECT,
  portfolioBookPages,
} from "@/data/portfolio";

export function PortfolioSection() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [hasOpened, setHasOpened] = useState(false);
  const [activeNav, setActiveNav] = useState<"prev" | "next" | null>(null);
  const total = portfolioBookPages.length;
  const current = portfolioBookPages[page];

  const goTo = useCallback(
    (next: number, nav?: "prev" | "next") => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      if (nav) setActiveNav(nav);
      if (clamped === page) return;
      setDirection(clamped > page ? 1 : -1);
      setPage(clamped);
      setHasOpened(true);
    },
    [page, total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(page - 1);
      if (e.key === "ArrowRight") goTo(page + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, page]);

  return (
    <Section
      id="portfolio"
      eyebrow="Portfolio"
      title="Open the Book"
      subtitle="A 3D flipbook of design portfolio"
    >
      <div className="mx-auto -mt-[1cm] flex w-full max-w-6xl flex-col items-center">
        {/* 3D book — aspect matches PDF spread 1684×595 */}
        <div
          className="relative w-full"
          style={{ perspective: "1800px" }}
        >
          <button
            type="button"
            aria-label={
              page < total - 1 ? "Flip to next page" : "Portfolio book"
            }
            onClick={() => {
              if (page < total - 1) goTo(page + 1);
              else setHasOpened(true);
            }}
            className="group relative w-full overflow-hidden rounded-lg border border-white/12 album-shadow-strong bg-[#111] text-left"
            style={{
              aspectRatio: `${PORTFOLIO_PAGE_ASPECT}`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Spine shadow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/35 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-black/40 to-transparent"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, rotateY: direction >= 0 ? -32 : 32, x: direction >= 0 ? 48 : -48 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: direction >= 0 ? 28 : -28, x: direction >= 0 ? -40 : 40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  priority={page < 2}
                  quality={90}
                />
              </motion.div>
            </AnimatePresence>

            <ClickableIndicator opened={hasOpened} />
          </button>
        </div>

        <SwipeHint className="!mt-4" />

        {/* Controls */}
        <div className="mt-6 flex w-full max-w-xl flex-col items-center gap-5">
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Previous page"
              onClick={() => goTo(page - 1, "prev")}
              disabled={page === 0}
              className={`selectable-item flex h-11 w-11 items-center justify-center rounded-full disabled:pointer-events-none disabled:opacity-30 ${
                activeNav === "prev" ? "selected" : "unselected"
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <p className="min-w-[7rem] text-center font-display text-[13px] tracking-[0.2em] text-primary/80 uppercase">
              {String(page + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>

            <button
              type="button"
              aria-label="Next page"
              onClick={() => goTo(page + 1, "next")}
              disabled={page === total - 1}
              className={`selectable-item flex h-11 w-11 items-center justify-center rounded-full disabled:pointer-events-none disabled:opacity-30 ${
                activeNav === "next" ? "selected" : "unselected"
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Compact page scrubber */}
          <div className="flex w-full items-center gap-3">
            <input
              type="range"
              min={0}
              max={total - 1}
              value={page}
              onChange={(e) => goTo(Number(e.target.value))}
              aria-label="Flip to page"
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#d99a5b]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
