"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useBgMusic } from "@/components/BgMusicProvider";

const links = [
  { href: "#about", label: "ABOUT ME" },
  { href: "#internship", label: "INTERNSHIP" },
  { href: "#social-media", label: "SOCIAL MEDIA" },
  { href: "#portfolio", label: "PORTFOLIO" },
  { href: "#contact", label: "CONTACT" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const { isPlaying, toggle } = useBgMusic();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled ? "bg-[#090909]/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-6 md:px-12">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          {/* Warm yellow glow — stays still */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-[-10px] rounded-full bg-[radial-gradient(circle,rgba(255,200,90,0.45)_0%,rgba(232,176,100,0.22)_45%,transparent_72%)] blur-[10px] transition-opacity duration-500 ${
              isPlaying ? "opacity-100" : "opacity-70"
            }`}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[-4px] rounded-full shadow-[0_0_18px_rgba(255,190,80,0.45),0_0_36px_rgba(232,160,60,0.25)]"
          />

          {/* Entire circle (rings + icon) spins while playing; freezes on pause */}
          <div
            className={`relative flex h-10 w-10 items-center justify-center animate-[spin_14s_linear_infinite] ${
              isPlaying
                ? "[animation-play-state:running]"
                : "[animation-play-state:paused]"
            }`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full border border-[#F0C060]/75"
              style={{
                boxShadow:
                  "inset 0 0 10px rgba(255,200,90,0.25), 0 0 12px rgba(255,190,80,0.35)",
              }}
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-px -translate-x-1/2 bg-[#F0C060]/90" />
              <span className="absolute bottom-0 left-1/2 h-1.5 w-px -translate-x-1/2 bg-[#F0C060]/45" />
              <span className="absolute left-0 top-1/2 h-px w-1.5 -translate-y-1/2 bg-[#F0C060]/60" />
              <span className="absolute right-0 top-1/2 h-px w-1.5 -translate-y-1/2 bg-[#F0C060]/60" />
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-label={
                isPlaying ? "Pause background music" : "Play background music"
              }
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8B478]/50 bg-[#090909]/40 text-[#F0C060] backdrop-blur-sm transition hover:scale-105 hover:border-[#F0C060] hover:text-[#FFD070]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" strokeWidth={1.25} />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 md:gap-x-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[10px] font-medium tracking-[0.22em] text-[#F5F2EC]/85 uppercase transition hover:text-[#F0C060] md:text-[11px]"
              style={{
                textShadow:
                  "0 0 12px rgba(255,200,90,0.08), 0 0 24px rgba(240,180,80,0.08), 0 0 36px rgba(255,190,80,0.06)",
              }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F0C060]/80 transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(255,200,90,0.35)]" />
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
