"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { AlbumGlowOrbs } from "@/components/AlbumGlowOrbs";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { CapsulePill } from "@/components/ui/CapsulePill";
import { usePulse } from "@/hooks/usePulse";
import { internships, type Internship } from "@/data/internships";
import { albums } from "@/data/albums";

const ACCENT = "#d99a5b";
const INTERNSHIP_GLOW =
  albums.find((a) => a.id === "internship")?.accent ?? "#F04545";

/** Emphasize metrics like 700+, ¥9M+, 3,000+, 20%, 50%+ */
function highlightMetrics(text: string): ReactNode {
  const pattern =
    /(¥[\d,]+(?:\.\d+)?[KMW]?\+|[\d,]+(?:\.\d+)?(?:[KMW]?\+|%\+?))/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(text.slice(last, match.index));
    }
    nodes.push(
      <span key={`m-${key++}`} className="font-semibold text-[#d99a5b]">
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes.length ? nodes : text;
}

function LogoBadge({ job }: { job: Internship }) {
  if (job.logoSrc) {
    return (
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
        <Image
          src={job.logoSrc}
          alt={`${job.company} logo`}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>
    );
  }
  return (
    <div
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white"
      style={{ backgroundColor: job.logoColor }}
    >
      {job.logoText}
    </div>
  );
}

function DetailCard({ job }: { job: Internship }) {
  const [pickedSkills, setPickedSkills] = useState<Set<string>>(() => new Set());

  return (
    <>
      <div className="flex items-start gap-4">
        <LogoBadge job={job} />
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold text-primary md:text-2xl">
            {job.company}
          </h3>
          <p className="mt-1 text-[12px] text-[#a0a0a0] md:text-[13px]">
            {job.role} · {job.period}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
        <div className="space-y-5">
          <Block title="Responsibilities" items={job.responsibilities} />
          <Block title="Achievements" items={job.achievements} />
        </div>

        <div className="space-y-5">
          {job.projects?.length ? (
            <Block title="Projects" items={job.projects} />
          ) : null}

          <div>
            <h4
              className="text-[10px] font-medium tracking-[0.2em] uppercase"
              style={{ color: ACCENT }}
            >
              Reflection
            </h4>
            <blockquote className="mt-3 border-l-2 border-[#3a3a3a] pl-3 text-[12px] leading-relaxed text-[#c8c8c8] italic md:text-[13px]">
              “{highlightMetrics(job.reflection)}”
            </blockquote>
          </div>

          <div>
            <h4
              className="text-[10px] font-medium tracking-[0.2em] uppercase"
              style={{ color: ACCENT }}
            >
              Skills Learned
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {job.skills.map((skill) => {
                const selected = pickedSkills.has(skill);
                return (
                  <CapsulePill
                    key={skill}
                    selected={selected}
                    onSelectedChange={(next) => {
                      setPickedSkills((prev) => {
                        const copy = new Set(prev);
                        if (next) copy.add(skill);
                        else copy.delete(skill);
                        return copy;
                      });
                    }}
                    className="normal-case tracking-normal text-[13px] !px-4 !py-1.5"
                  >
                    {skill}
                  </CapsulePill>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4
        className="text-[10px] font-medium tracking-[0.2em] uppercase"
        style={{ color: ACCENT }}
      >
        {title}
      </h4>
      <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-[#c8c8c8] md:text-[13px]">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#666]" />
            <span>{highlightMetrics(item)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InternshipSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = internships[activeIndex] ?? internships[0];
  const pulse = usePulse(true);
  const glowColor = useMemo(
    () => active.logoColor || INTERNSHIP_GLOW,
    [active.logoColor],
  );

  return (
    <Section
      id="internship"
      eyebrow="Internship"
      title="What I've Built?"
      subtitle="Learning Through Doing"
      className="relative !overflow-visible"
    >
      {/* Albums-style ambient orbs behind the detail stage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-visible"
      >
        <div className="absolute left-[58%] top-[52%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 md:h-[560px] md:w-[560px]">
          <AlbumGlowOrbs
            active
            colors={[glowColor, INTERNSHIP_GLOW]}
            pulse={pulse * 0.55}
          />
        </div>
      </div>

      <div className="relative z-[1]">
        {/* Mobile: horizontal tabs */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2 md:hidden">
          {internships.map((job, i) => (
            <CapsulePill
              key={job.id}
              selected={i === activeIndex}
              onClick={() => setActiveIndex(i)}
              onSelectedChange={() => setActiveIndex(i)}
              className="shrink-0 !normal-case !tracking-normal flex-col !items-start !gap-0.5 !px-3.5 !py-2 text-left"
            >
              <span className="text-[12px] font-medium">{job.company}</span>
              <span className="text-[10px] opacity-80">{job.period}</span>
            </CapsulePill>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-10">
          {/* Desktop: vertical playlist / timeline */}
          <nav
            aria-label="Internship timeline"
            className="relative hidden md:block"
          >
            {/* Vertical play-progress rail */}
            <div
              aria-hidden
              className="absolute top-2 bottom-2 left-[7px] w-[3px] overflow-hidden rounded-full bg-white/12"
            >
              <motion.div
                className="absolute inset-x-0 top-0 origin-top rounded-full"
                style={{
                  background: `linear-gradient(180deg, var(--color-accent-click), var(--color-unselected-border))`,
                  boxShadow: `0 0 10px var(--color-selected-glow)`,
                  height: `${
                    internships.length <= 1
                      ? 100
                      : (activeIndex / (internships.length - 1)) * 100
                  }%`,
                }}
                animate={{
                  height: `${
                    internships.length <= 1
                      ? 100
                      : (activeIndex / (internships.length - 1)) * 100
                  }%`,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
            </div>
            <ul className="space-y-8">
              {internships.map((job, i) => {
                const selected = i === activeIndex;
                return (
                  <li key={job.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className="group relative flex w-full gap-4 pl-0 text-left transition-opacity duration-200"
                    >
                      <span
                        className={`selectable-item dot-node relative z-[1] mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full ${
                          selected ? "selected" : "unselected"
                        }`}
                      />
                      <span className="min-w-0">
                        <span
                          className={`block text-[14px] font-semibold ${
                            selected ? "text-[#f5c49a]" : "text-[#888]"
                          }`}
                        >
                          {job.company}
                        </span>
                        <span
                          className={`mt-0.5 block text-[11px] tracking-wide ${
                            selected
                              ? "text-[var(--color-accent-click)]"
                              : "text-[#666]"
                          }`}
                        >
                          {job.period}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#8a8a8a]">
                          {job.roleShort}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Detail card */}
          <div className="min-w-0">
            <div className="rounded-[20px] border border-[#2a2a2a] bg-[#161514]/92 p-5 backdrop-blur-sm md:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <DetailCard job={active} />
                </motion.div>
              </AnimatePresence>
            </div>

            <ProgressDots
              className="mt-5 md:hidden"
              count={internships.length}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
