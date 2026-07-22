"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ClickableIndicator } from "@/components/ui/ClickableIndicator";
import {
  educationTimeline,
  explorerPopup,
  lifestyleMoments,
  personalValues,
  whoAmIIntro,
} from "@/data/site";

export function AboutMe() {
  const [explorerOpen, setExplorerOpen] = useState(false);

  useEffect(() => {
    if (!explorerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExplorerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [explorerOpen]);

  return (
    <div id="about" className="relative">
      <Section
        id="who-am-i"
        eyebrow="About Me"
        title="Who Am I?"
        subtitle={whoAmIIntro}
        subtitleClassName="max-w-none whitespace-normal md:whitespace-nowrap"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            className="relative mx-auto flex w-full max-w-[420px] items-center justify-center"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            {/* Warm yellow halo behind the circular photo */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[-28%] rounded-full bg-[radial-gradient(circle,rgba(255,210,110,0.28)_0%,rgba(240,180,80,0.16)_38%,rgba(220,150,50,0.06)_62%,transparent_78%)] blur-[44px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[-14%] rounded-full bg-[radial-gradient(circle,rgba(255,200,90,0.22)_0%,rgba(232,176,100,0.1)_48%,transparent_72%)] blur-[28px]"
            />
            {/* Outer vinyl rings */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[-4%] rounded-full border border-[#F0C060]/28"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[-8%] rounded-full border border-[#F0C060]/14"
            />

            {/* Static vinyl record */}
            <div className="relative aspect-square w-full overflow-hidden rounded-full border border-[#F0C060]/40 shadow-[0_0_48px_rgba(255,200,90,0.32)]">
              {/* Vinyl groove texture */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full opacity-40"
                style={{
                  background:
                    "repeating-radial-gradient(circle at center, transparent 0 6px, rgba(240,192,96,0.12) 6px 7px)",
                }}
              />
              <Image
                src="/albums/social.png"
                alt="Lumi lifestyle"
                fill
                className="object-cover"
                sizes="420px"
              />
              {/* Center spindle / label */}
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 z-10 h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F0C060]/55 bg-[#090909] shadow-[0_0_20px_rgba(255,200,90,0.4)]"
              >
                <div className="absolute left-1/2 top-1/2 h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0C060]" />
              </div>
            </div>
          </motion.div>

          <div>
            <ol className="relative space-y-0 border-l border-white/15 pl-8">
              {educationTimeline.map((item) => (
                <li key={item.year} className="group relative pb-10 last:pb-0">
                  <span className="absolute -left-[39px] top-1.5 flex h-3.5 w-3.5 rounded-full border border-accent bg-[#090909] transition group-hover:scale-110 group-hover:border-[#D8B08C] group-hover:shadow-[0_0_12px_rgba(216,176,140,0.45)]">
                    <span className="m-auto h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <div
                    className={`origin-left transition-transform duration-300 ease-out ${
                      item.hover === "strong"
                        ? "group-hover:scale-[1.18]"
                        : "group-hover:scale-[1.06]"
                    }`}
                  >
                    <p className="font-num text-xs tracking-[0.18em] text-accent uppercase">
                      {item.year}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-secondary">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <motion.a
          href="#human"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="absolute bottom-8 right-10 z-[6] flex flex-col items-end gap-1.5 text-[10px] font-medium tracking-[0.28em] text-[#F5F2EC]/75 uppercase transition hover:text-[#D8B08C] md:bottom-10 md:right-14"
        >
          <span>Scroll down</span>
          <motion.span
            className="pr-1"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
        </motion.a>
      </Section>

      <Section
        id="human"
        eyebrow="About Me"
        title="The Human Behind the CV"
        subtitle="Travel shaped my perspective. Curiosity shapes my content."
      >
        <div className="-mt-[0.7cm]">
          {/* Diagonal mosaic: 01 tall left · 04 tall right · 02/03 & 05/06 between */}
          <div className="grid auto-rows-[150px] grid-cols-2 grid-flow-dense gap-3 sm:auto-rows-[180px] sm:gap-3.5 md:grid-cols-4 md:auto-rows-[200px] lg:auto-rows-[230px]">
            {lifestyleMoments.map((m, i) => {
              const spanClass = m.span === "tall" ? "row-span-2" : "";
              const isExplorer = "opens" in m && m.opens === "explorer";

              return (
                <motion.figure
                  key={m.src}
                  role={isExplorer ? "button" : undefined}
                  tabIndex={isExplorer ? 0 : undefined}
                  onClick={isExplorer ? () => setExplorerOpen(true) : undefined}
                  onKeyDown={
                    isExplorer
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setExplorerOpen(true);
                          }
                        }
                      : undefined
                  }
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: Math.min(i * 0.05, 0.35), duration: 0.45 }}
                  className={`group relative overflow-hidden rounded-[12px] ${spanClass} ${
                    isExplorer ? "cursor-pointer" : ""
                  }`}
                  aria-label={isExplorer ? "Open Explorer details" : undefined}
                >
                  <Image
                    src={m.src}
                    alt={`${m.label} — ${m.notes.join(", ")}`}
                    fill
                    style={{ objectPosition: m.objectPosition }}
                    className="object-cover [filter:saturate(0.4)] transition-[filter,transform] duration-500 ease-out group-hover:scale-105 group-hover:[filter:saturate(1)]"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {/* Bottom gradient mask for text readability */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.15)_55%,transparent_100%)]"
                  />
                  <figcaption className="absolute inset-x-4 bottom-4 z-[2] text-left">
                    <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <span className="text-[14px] font-bold tracking-[0.08em] text-[#9a9a9a] md:text-[15px]">
                        {m.index}
                      </span>
                      <span className="text-[14px] font-normal text-[#9a9a9a] md:text-[15px]">
                        ·
                      </span>
                      <span className="font-display text-[15px] font-medium tracking-[0.14em] text-[#E3B478] uppercase md:text-[16px]">
                        {m.label}
                      </span>
                    </p>
                    <div className="mt-1.5 space-y-0.5">
                      {m.notes.map((note) => (
                        <p
                          key={note}
                          className="text-[11px] leading-snug tracking-[0.04em] text-[#c8c8c8]"
                        >
                          {note}
                        </p>
                      ))}
                    </div>
                  </figcaption>
                  {isExplorer ? (
                    <ClickableIndicator opened={explorerOpen} />
                  ) : null}
                </motion.figure>
              );
            })}
          </div>

          {/* Personal Values — up 0.35cm total */}
          <div className="-mt-[0.35cm] border-t border-white/10 pt-5 md:pt-6">
            <h3 className="text-[11px] font-medium tracking-[2px] text-[#E3B478] uppercase md:text-[12px]">
              Personal Values
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-x-[10px] gap-y-2.5">
              {personalValues.map((v) => (
                <span
                  key={v}
                  className="rounded-full border border-[#444] px-4 py-1.5 text-[11px] text-[#E8E8E8]"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Explorer popup */}
      <AnimatePresence>
        {explorerOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close Explorer"
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setExplorerOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="explorer-title"
              initial={{ opacity: 0, y: 24, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 0.9 }}
              exit={{ opacity: 0, y: 16, scale: 0.88 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 w-full max-w-md origin-center border border-[#D8B08C]/30 bg-[#0c0c0c] px-8 py-10 shadow-[0_0_60px_rgba(216,176,140,0.12)] md:px-10 md:py-12"
            >
              <button
                type="button"
                onClick={() => setExplorerOpen(false)}
                className="absolute right-4 top-4 text-[#F5F2EC]/60 transition hover:text-[#D8B08C]"
                aria-label="Close"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>

              <h3
                id="explorer-title"
                className="font-display text-center text-2xl tracking-[0.2em] text-[#F5F2EC] uppercase md:text-3xl"
              >
                {explorerPopup.title}
              </h3>

              <div className="mt-8 text-center">
                <p className="font-display text-5xl tracking-tight text-[#D8B08C] md:text-6xl">
                  {explorerPopup.statNumber}
                </p>
                <p className="mt-1 font-display text-sm tracking-[0.28em] text-[#F5F2EC]/85 uppercase">
                  {explorerPopup.statLabel}
                </p>
              </div>

              <ul className="mx-auto mt-8 max-w-[14rem] space-y-2 text-center">
                {explorerPopup.countries.map((c) => (
                  <li
                    key={c}
                    className="text-sm tracking-[0.08em] text-[#F5F2EC]/80"
                  >
                    {c}
                  </li>
                ))}
                <li className="pt-1 text-[#D8B08C]/80">…</li>
              </ul>

              <p className="mx-auto mt-10 max-w-xs text-center font-script text-xl leading-snug text-[#D8B08C] md:text-2xl">
                “{explorerPopup.quote}”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
