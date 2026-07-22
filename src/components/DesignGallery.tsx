"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { designWorks } from "@/data/content";

export function DesignGallery() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const active = designWorks.find((w) => w.id === activeId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2">
        {designWorks.map((work, index) => (
          <motion.button
            key={work.id}
            type="button"
            onClick={() => setActiveId(work.id)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.4 }}
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left transition hover:scale-[1.015]"
            style={{
              aspectRatio: index % 3 === 0 ? "4/5" : index % 3 === 1 ? "1/1" : "5/4",
              background: `linear-gradient(145deg, ${work.tone}55, #141414 70%)`,
            }}
          >
            <div className="flex h-full flex-col justify-end p-5">
              <p className="font-display text-[10px] tracking-[0.2em] text-primary/60 uppercase">
                {work.category}
              </p>
              <p className="font-display mt-1 text-lg font-semibold text-primary">
                {work.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setActiveId(null)}
            />
            <motion.div
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                background: `linear-gradient(160deg, ${active.tone}66, #121212 65%)`,
              }}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setActiveId(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-primary"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-[16/10] w-full" />
              <div className="bg-black/40 px-8 py-6 backdrop-blur-md">
                <p className="font-display text-[11px] tracking-[0.22em] text-secondary uppercase">
                  {active.category}
                </p>
                <h3 className="font-display mt-2 text-3xl font-semibold text-primary">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm text-primary/70">
                  Replace this placeholder with your final design asset. Click
                  any tile to open the lightbox preview.
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
