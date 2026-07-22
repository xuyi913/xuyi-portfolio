"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Compass, Mail } from "lucide-react";
import { CapsulePill } from "@/components/ui/CapsulePill";

/**
 * Poster hero — desktop editorial layout; mobile stacked document flow.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#090909] md:h-[100svh] md:min-h-[720px]"
    >
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_48%,rgba(216,176,140,0.09),transparent_58%)] opacity-50 md:opacity-100" />
        {/* Flowing gold lines — top left */}
        <svg
          className="absolute left-0 top-0 h-[55%] w-[50%] opacity-[0.14] md:opacity-[0.35]"
          viewBox="0 0 600 500"
          fill="none"
        >
          <path
            d="M20 80C120 40 180 160 280 110C360 70 400 20 520 60"
            stroke="#D8B08C"
            strokeWidth="1.2"
          />
          <path
            d="M40 140C140 90 200 200 320 150C400 115 460 70 560 110"
            stroke="#D8B08C"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M10 200C100 170 160 260 260 220"
            stroke="#D8B08C"
            strokeWidth="0.8"
            opacity="0.5"
          />
        </svg>
        <div className="film-grain absolute inset-0 opacity-60 md:opacity-100" />
      </div>

      {/* Vinyl — softer on mobile, sits behind portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[22%] z-[2] h-[min(70vw,280px)] w-[min(70vw,280px)] -translate-x-1/2 opacity-40 md:left-[calc(58%+2cm)] md:top-[46%] md:h-[min(58vw,500px)] md:w-[min(58vw,500px)] md:-translate-y-1/2 md:opacity-100"
      >
        <div className="absolute inset-[-22%] rounded-full bg-[radial-gradient(circle,rgba(255,210,110,0.21)_0%,rgba(240,180,80,0.12)_40%,rgba(220,150,50,0.037)_65%,transparent_78%)] blur-[48px] opacity-[0.45] md:opacity-[0.78]" />
        <div className="absolute inset-[-10%] rounded-full bg-[radial-gradient(circle,rgba(255,200,90,0.184)_0%,rgba(232,176,100,0.074)_50%,transparent_72%)] blur-[32px] opacity-60 md:opacity-100" />

        <motion.div
          className="absolute inset-0 overflow-hidden rounded-full border border-[#F0C060]/70 bg-[#16120e] opacity-20 shadow-[0_0_50px_rgba(255,200,90,0.276)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="absolute inset-[3%] rounded-full"
            style={{
              background:
                "repeating-radial-gradient(circle at center, transparent 0 5px, rgba(240,192,96,0.55) 5px 6px)",
            }}
          />
          <div className="absolute inset-[1.5%] rounded-full border border-[#F0C060]/55" />
          <div className="absolute inset-[6%] rounded-full border border-[#E8B040]/30" />
          <div className="absolute inset-[14%] rounded-full border border-[#E0A838]/25" />
          <div className="absolute inset-[24%] rounded-full border border-[#D89830]/22" />
          <div className="absolute inset-[36%] rounded-full border border-[#F0C060]/18" />
          <div className="absolute left-1/2 top-1/2 h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F0C060]/75 bg-[radial-gradient(circle_at_35%_30%,#4a3820_0%,#1a140c_70%)] shadow-[0_0_24px_rgba(255,200,90,0.414)]">
            <div className="absolute inset-[18%] rounded-full border border-[#F0C060]/40" />
            <div className="absolute left-1/2 top-1/2 h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0C060]" />
          </div>
        </motion.div>
      </div>

      {/* ══════════════ MOBILE LAYOUT (≤768px) ══════════════ */}
      <div className="relative z-[5] flex flex-col items-center px-6 pb-12 pt-24 text-center md:hidden">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="flex flex-col items-center"
        >
          <h2 className="heading-lg text-[34px] leading-none text-[#F5F2EC]">
            XU YI
          </h2>

          <span className="mt-3 inline-flex rounded-full bg-[#D8B08C] px-3.5 py-1 text-[9px] font-semibold tracking-[0.14em] text-[#090909] uppercase">
            Content & Growth
          </span>

          <p className="mt-4 max-w-[20rem] text-[14.5px] leading-[1.6] text-[#F5F2EC]/85">
            I create and share content that inspires, connects, and leaves a
            lasting impact.
          </p>

          <CapsulePill
            href="#who-am-i"
            className="invite mt-6 text-[10px]"
          >
            <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
            Explore my journey
          </CapsulePill>

          <div className="mt-8 mb-3 flex items-center justify-center gap-3.5">
            <SocialCircle href="https://www.xiaohongshu.com" label="Xiaohongshu">
              <span className="text-[11px] font-semibold tracking-tight">小红书</span>
            </SocialCircle>
            <SocialCircle href="https://instagram.com/lu.mi94" label="Instagram">
              <InstagramIcon />
            </SocialCircle>
            <SocialCircle href="mailto:lumi.xu@example.com" label="Email">
              <Mail className="h-[1.14rem] w-[1.14rem]" strokeWidth={1.5} />
            </SocialCircle>
          </div>
          <div className="space-y-0.5 text-[10px] text-[#D8B08C]">
            <p>rednote: 268369150</p>
            <p>inst: lu.mi94</p>
          </div>
        </motion.div>
      </div>

      {/* ══════════════ DESKTOP LAYOUT (≥769px) ══════════════ */}

      {/* LEFT: welcome / playlist / subtitle — desktop only */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="absolute left-8 top-[calc(16%+3.5cm)] z-[3] hidden w-[min(42vw,520px)] md:left-12 md:top-[calc(15%+3.5cm)] md:block lg:w-[min(40vw,560px)]"
      >
        <p className="hero-welcome-text text-[10px] font-medium tracking-[0.35em] text-[#D8B08C] uppercase md:text-[11px]">
          Welcome to my world
        </p>

        <div className="hero-main-title relative mt-4 md:mt-5">
          <p className="heading-xl text-[clamp(3.5rem,9.5vw,7.2rem)] leading-[0.85] text-[#F5F2EC]">
            MY
          </p>
          <p className="heading-xl relative z-[1] -mt-1 text-[clamp(3.5rem,9.5vw,7.2rem)] leading-[0.85] text-[#D8B08C] md:-mt-2">
            PLAYLIST
          </p>
        </div>

        <p className="hero-subtitle relative z-[3] mt-5 max-w-[22rem] text-[19px] font-normal leading-relaxed text-[#F5F2EC]/80 md:mt-6 md:text-[20px]">
          Building meaningful content with creativity and purpose.
        </p>
      </motion.div>

      {/* Socials — desktop bottom left */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="absolute bottom-[calc(2rem+1.5cm)] left-8 z-[6] hidden md:bottom-[calc(2.5rem+1.5cm)] md:left-12 md:block"
      >
        <div className="mb-3 flex items-center gap-3.5">
          <SocialCircle href="https://www.xiaohongshu.com" label="Xiaohongshu">
            <span className="text-[11px] font-semibold tracking-tight">小红书</span>
          </SocialCircle>
          <SocialCircle href="https://instagram.com/lu.mi94" label="Instagram">
            <InstagramIcon />
          </SocialCircle>
          <SocialCircle href="mailto:lumi.xu@example.com" label="Email">
            <Mail className="h-[1.14rem] w-[1.14rem]" strokeWidth={1.5} />
          </SocialCircle>
        </div>
        <div className="space-y-0.5 text-[11px] text-[#D8B08C] md:text-[12px]">
          <p>rednote: 268369150</p>
          <p>inst: lu.mi94</p>
        </div>
      </motion.div>

      {/* Portrait — desktop absolute */}
      <motion.div
        className="absolute z-[5] hidden select-none md:block"
        style={{
          top: "calc(46% - min(29vw, 250px))",
          bottom: 0,
          left: "calc(62% - 6cm)",
          width: "min(50vw, 540px)",
          x: "-50%",
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={{
          opacity: 1,
          y: [0, -8, 0],
        }}
        transition={{
          opacity: { duration: 0.85, delay: 0.12 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.85 },
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/albums/hero-portrait.png"
          alt="Xu Yi (Lumi)"
          draggable={false}
          className="pointer-events-none h-[132%] w-auto max-w-none -translate-x-[16%] -translate-y-[12%] [image-rendering:auto] [filter:contrast(1.06)_brightness(1.14)_saturate(0.92)_drop-shadow(0_4px_14px_rgba(0,0,0,0.2))]"
        />
      </motion.div>

      {/* Right column — desktop */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="absolute right-[8%] top-[calc(28%+4cm)] z-[6] hidden w-[min(28vw,280px)] text-left md:right-[10%] md:top-[calc(30%+4cm)] md:block md:w-[260px]"
      >
        <h2 className="heading-lg text-[clamp(2rem,3.8vw,3.2rem)] text-[#F5F2EC]">
          XU YI
        </h2>

        <span className="mt-3 inline-flex rounded-full bg-[#D8B08C] px-3.5 py-1 text-[9px] font-semibold tracking-[0.14em] text-[#090909] uppercase md:text-[10px]">
          Content & Growth
        </span>

        <p className="mt-5 text-[13px] font-normal leading-relaxed text-[#F5F2EC]/85 md:text-sm">
          I create and share content that inspires, connects, and leaves a
          lasting impact.
        </p>

        <CapsulePill
          href="#who-am-i"
          className="invite mt-7 text-[10px] md:text-[11px]"
        >
          <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
          Explore my journey
        </CapsulePill>
      </motion.div>
    </section>
  );
}

function SocialCircle({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="btn-glow flex h-[2.925rem] w-[2.925rem] items-center justify-center rounded-full border border-[#F5F2EC]/50 text-[#F5F2EC] transition hover:border-[#D8B08C] hover:text-[#D8B08C]"
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[1.14rem] w-[1.14rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
