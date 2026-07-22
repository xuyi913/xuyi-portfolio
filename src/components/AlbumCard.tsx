"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import type { Album } from "@/data/albums";
import { CapsulePill } from "@/components/ui/CapsulePill";

interface AlbumCardProps {
  album: Album | null;
  open: boolean;
  onClose: () => void;
}

export function AlbumCard({ album, open, onClose }: AlbumCardProps) {
  return (
    <AnimatePresence>
      {open && album && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.button
            type="button"
            aria-label="Close overlay"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="album-card-heading"
            className="glass relative z-10 flex w-full max-w-[820px] overflow-hidden rounded-[24px] shadow-[0_30px_100px_rgba(0,0,0,0.55)] aspect-[2/1] max-h-[min(430px,78vh)]"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative hidden h-full w-1/2 shrink-0 md:block">
              <Image
                src={album.cover}
                alt={`${album.title} cover`}
                fill
                className="object-cover"
                sizes="410px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
            </div>

            <div className="relative flex w-full flex-1 flex-col px-7 py-7 md:w-1/2 md:px-9 md:py-8">
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-primary/70 transition hover:border-white/35 hover:text-primary"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>

              {!album.hideCardLabel ? (
                <p className="font-display text-[10px] font-semibold tracking-[0.28em] text-secondary uppercase">
                  {album.label}
                </p>
              ) : null}

              <h2
                id="album-card-heading"
                className={`font-display text-3xl font-bold tracking-tight text-primary md:text-4xl ${
                  !album.hideCardLabel ? "mt-2.5" : "mt-0"
                }`}
              >
                {album.cardHeading}
              </h2>

              {album.cardSubheading || (!album.hideCardLabel && album.title) ? (
                <p className="mt-1.5 font-serif text-base italic text-secondary/90 md:text-lg">
                  {album.cardSubheading ?? album.title}
                </p>
              ) : null}

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-primary/75 md:mt-5 md:text-[15px]">
                {album.cardBlocks?.length ? (
                  album.cardBlocks.map((block) => (
                    <div key={block.label}>
                      {block.items?.length ? (
                        <div>
                          <p>
                            • <span className="text-primary/85">{block.label}</span>
                          </p>
                          <div className="mt-1.5 space-y-1 pl-4">
                            {block.items.map((item) => (
                              <p key={item}>{item}</p>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p>• {block.label}</p>
                      )}
                    </div>
                  ))
                ) : (
                  album.cardDescription.map((line) => {
                    if (album.id === "internship" && line.includes("—")) {
                      const [company, ...restParts] = line.split("—");
                      const rest = restParts.join("—").trim();
                      return (
                        <p key={line}>
                          •{" "}
                          <span className="font-medium text-[#D8B08C]">
                            {company.trim()}
                          </span>
                          {" — "}
                          {rest}
                        </p>
                      );
                    }
                    if (album.id === "portfolio") {
                      const match = line.match(/^(\d+)\s+(.+)$/);
                      if (match) {
                        return (
                          <p key={line}>
                            ·{" "}
                            <span className="font-medium text-[#D8B08C]">
                              {match[1]}
                            </span>{" "}
                            {match[2]}
                          </p>
                        );
                      }
                    }
                    if (album.id === "contact") {
                      if (line === "Resume Download") {
                        return (
                          <p key={line}>
                            ·{" "}
                            <a
                              href="/resume.pdf"
                              download="Xu-Yi-Resume.pdf"
                              className="font-medium text-[#D8B08C] transition hover:text-[#E8C49A]"
                            >
                              Resume Download
                            </a>
                          </p>
                        );
                      }
                      return <p key={line}>· {line}</p>;
                    }
                    return <p key={line}>• {line}</p>;
                  })
                )}
              </div>

              <div className="mt-5 md:mt-6">
                <CapsulePill
                  href={album.href}
                  onClick={onClose}
                  className="text-[11px] tracking-[0.22em]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                  {album.cta}
                </CapsulePill>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
