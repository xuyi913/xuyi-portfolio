"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Album } from "@/data/albums";
import { ClickableIndicator } from "@/components/ui/ClickableIndicator";

interface AlbumCarouselProps {
  albums: Album[];
  activeIndex: number;
  onChange: (index: number) => void;
  onSelect: (index: number) => void;
  pulse?: number;
  /** When true, the active cover’s “+” switches to opened (rule ①) */
  cardOpen?: boolean;
}

function circularOffset(index: number, active: number, length: number) {
  let offset = index - active;
  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;
  return offset;
}

export function AlbumCarousel({
  albums,
  activeIndex,
  onChange,
  onSelect,
  pulse = 0,
  cardOpen = false,
}: AlbumCarouselProps) {
  const dragRef = useRef<{
    startX: number;
    lastX: number;
    dragging: boolean;
    moved: boolean;
  }>({ startX: 0, lastX: 0, dragging: false, moved: false });
  const wheelLock = useRef(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const dragX = useMotionValue(0);
  const smoothDrag = useSpring(dragX, { stiffness: 260, damping: 32, mass: 0.6 });
  const [dragOffset, setDragOffset] = useState(0);

  useEffect(() => {
    const unsub = smoothDrag.on("change", (v) => setDragOffset(v));
    return unsub;
  }, [smoothDrag]);

  const go = useCallback(
    (delta: number) => {
      onChange(((activeIndex + delta) % albums.length + albums.length) % albums.length);
    },
    [activeIndex, albums.length, onChange],
  );

  useEffect(() => {
    dragX.set(0);
  }, [activeIndex, dragX]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const onWheel = (e: ReactWheelEvent) => {
    if (wheelLock.current) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 16) return;
    wheelLock.current = true;
    go(delta > 0 ? 1 : -1);
    window.setTimeout(() => {
      wheelLock.current = false;
    }, 480);
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    dragRef.current = {
      startX: e.clientX,
      lastX: e.clientX,
      dragging: true,
      moved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.lastX = e.clientX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    // Map pixels → fractional slide offset for live 3D tilt
    dragX.set(dx / 210);
  };

  const onPointerUp = () => {
    if (!dragRef.current.dragging) return;
    const dx = dragRef.current.lastX - dragRef.current.startX;
    const moved = dragRef.current.moved;
    dragRef.current.dragging = false;

    if (Math.abs(dx) > 56) {
      go(dx < 0 ? 1 : -1);
    }
    dragX.set(0);

    // Prevent click after drag
    if (moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    }
  };

  return (
    <div
      className="relative mx-auto w-full max-w-6xl select-none"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        perspective: "1200px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      <div
        className="relative mx-auto flex h-[300px] items-center justify-center sm:h-[360px] md:h-[420px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {albums.map((album, index) => {
          const base = circularOffset(index, activeIndex, albums.length);
          const offset = base - dragOffset;
          const abs = Math.abs(offset);
          if (abs > 2.6) return null;

          const isActive = Math.abs(offset) < 0.35;
          const x = offset * 175;
          const z = -Math.abs(offset) * 180;
          const rotateY = offset * -52;
          const scale =
            (isActive ? 1 : Math.max(0.62, 1 - abs * 0.18)) *
            (isActive ? 1 + pulse * 0.03 : 1);
          const opacity = Math.max(0.28, 1 - abs * 0.32);
          const zIndex = Math.round(30 - abs * 8);
          const isHover = hovered === index && isActive;

          return (
            <motion.button
              key={album.id}
              type="button"
              initial={false}
              animate={{
                x,
                z,
                rotateY,
                scale: isHover ? scale * 1.05 : scale,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 26,
                mass: 0.85,
              }}
              onClick={() => {
                if (dragRef.current.moved) return;
                if (isActive) onSelect(index);
                else onChange(index);
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              className={`group absolute h-[230px] w-[230px] overflow-hidden rounded-[22px] sm:h-[270px] sm:w-[270px] md:h-[320px] md:w-[320px] ${
                isActive ? "album-shadow-strong" : "album-shadow"
              }`}
              style={{
                zIndex,
                transformStyle: "preserve-3d",
                transformPerspective: 1200,
                cursor: isActive ? "pointer" : "grab",
              }}
              aria-label={`${album.title} album`}
            >
              <Image
                src={album.cover}
                alt={album.title}
                fill
                className="object-cover"
                sizes="320px"
                priority={isActive}
                draggable={false}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isActive
                    ? "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.28))"
                    : "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.45))",
                }}
              />
              {/* Edge highlight for glass depth */}
              <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/10" />
              <ClickableIndicator opened={isActive && cardOpen} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
