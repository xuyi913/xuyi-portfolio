"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Section } from "@/components/ui/Section";
import { ClickableIndicator } from "@/components/ui/ClickableIndicator";
import { SwipeHint, ClickHint } from "@/components/ui/SwipeHint";
import {
  socialBio,
  socialFeed,
  socialStats,
  type SocialFeedColumn,
} from "@/data/site";

/** Caption left + likes right on one row */
function FeedMeta({
  caption,
  likes,
}: {
  caption: string;
  likes?: number;
}) {
  return (
    <div className="mt-2 flex min-w-0 items-center gap-2">
      <p className="min-w-0 flex-1 truncate text-[9px] leading-[1.4] text-[#b8b8b8]">
        {caption}
      </p>
      {typeof likes === "number" ? (
        <span className="flex shrink-0 items-center gap-1 text-[9px] text-[#d97a7a]">
          <Heart className="h-3 w-3 fill-[#d97a7a] stroke-[#d97a7a]" />
          {likes}
        </span>
      ) : null}
    </div>
  );
}

function FeedColumn({
  column,
  index,
  opened,
  onNavigate,
}: {
  column: SocialFeedColumn;
  index: number;
  opened: boolean;
  onNavigate: (e: ReactMouseEvent) => void;
}) {
  return (
    <motion.a
      href={column.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-[3/4] min-h-[280px] flex-1 overflow-hidden rounded-lg md:aspect-auto md:min-h-[360px]">
        <Image
          src={column.image}
          alt={column.overlayTitle ?? column.caption}
          fill
          className="pointer-events-none object-cover"
          sizes="280px"
          draggable={false}
        />
        {column.overlayTitle ? (
          <div
            className="absolute inset-x-0 bottom-0 px-3 pb-3 pt-14"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
            }}
          >
            <p className="text-[15px] font-semibold tracking-wide text-white">
              {column.overlayTitle}
            </p>
          </div>
        ) : null}
        <ClickableIndicator opened={opened} />
      </div>
      <FeedMeta caption={column.caption} likes={column.likes} />
    </motion.a>
  );
}

export function SocialSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(30);
  const [dragging, setDragging] = useState(false);
  const [openedIds, setOpenedIds] = useState<Set<string>>(() => new Set());

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const ratio = maxScroll > 0 ? el.scrollLeft / maxScroll : 0;
    setProgress(ratio);
    setThumbWidth(
      el.scrollWidth > 0 ? (el.clientWidth / el.scrollWidth) * 100 : 100,
    );
  }, []);

  useEffect(() => {
    updateProgress();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateProgress);
    ro.observe(el);
    window.addEventListener("resize", updateProgress);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Touch: keep native scroll; only mouse/pen drag
    if (e.pointerType === "touch") return;
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    const drag = dragRef.current;
    if (!el || !drag.active) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 4) drag.moved = true;
    el.scrollLeft = drag.scrollLeft - dx;
    updateProgress();
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    try {
      scrollRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  };

  const handleNavigate = (id: string) => (e: ReactMouseEvent) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      dragRef.current.moved = false;
      return;
    }
    setOpenedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <Section id="social-media" eyebrow="Social Media" headerClassName="mb-6 md:mb-8">
      <div className="-mt-[1cm] mb-[22px] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <div className="flex items-stretch gap-4 md:gap-5">
            <div className="red-bar mt-1 hidden self-stretch md:block" />
            <h2 className="heading-lg text-[clamp(2.4rem,7vw,4.5rem)] text-primary">
              Share Life Insights
            </h2>
          </div>
          <p className="mt-4 max-w-xl text-base font-normal leading-relaxed text-secondary md:ml-9 md:text-lg">
            Stories, ideas, and lessons worth keeping.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-end sm:gap-8 md:justify-end">
          <div className="text-[11px] leading-[1.6] text-[#9a9a9a] sm:text-right">
            {socialBio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="flex gap-5 sm:justify-end">
            {socialStats.map((stat) => (
              <div key={stat.label} className="sm:text-right">
                <p className="text-[20px] font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-[11px] tracking-[1px] text-[#8a8a8a] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery: horizontal scroll + peek + swipe hint */}
      <div className="gallery-wrapper relative mt-[1cm]">
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`scroll-container gallery-scroll gap-3 scroll-smooth pb-1 ${
            dragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {socialFeed.map((column, index) => (
            <div
              key={column.id}
              className="scroll-item gallery-item w-[220px] md:w-[280px]"
            >
              <FeedColumn
                column={column}
                index={index}
                opened={openedIds.has(column.id)}
                onNavigate={handleNavigate(column.id)}
              />
            </div>
          ))}
        </div>

        <SwipeHint />
        <ClickHint className="!mt-1.5" />

        <div
          className="scroll-progress-track relative mt-4 h-[3px] w-full overflow-hidden rounded-sm bg-[#2a2a2a]"
          aria-hidden
        >
          <div
            className="scroll-progress-thumb absolute top-0 h-full rounded-sm bg-[#d99a5b] transition-[left,width] duration-100 ease-linear"
            style={{
              width: `${thumbWidth}%`,
              left: `${progress * (100 - thumbWidth)}%`,
            }}
          />
        </div>
      </div>
    </Section>
  );
}
