"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  LayoutGrid,
  Pencil,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CapsulePill } from "@/components/ui/CapsulePill";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { aiTools, workflowSteps } from "@/data/site";

const stepIcons = [Search, BookOpen, LayoutGrid, Pencil, SlidersHorizontal] as const;

/** Visual groups for AI Toolkit — same order, dividers between groups */
const AI_TOOLKIT_GROUPS = [
  ["ChatGPT", "Claude", "Midjourney", "CapCut", "即梦AI"],
  ["Figma", "Photoshop", "Illustrator"],
  ["Excel", "Notion"],
] as const;

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(workflowSteps[0].id);
  const [pickedTools, setPickedTools] = useState<Set<string>>(() => new Set());
  const active =
    workflowSteps.find((s) => s.id === activeStep) ?? workflowSteps[0];
  const activeIndex = Math.max(
    0,
    workflowSteps.findIndex((s) => s.id === activeStep),
  );

  const progressPct = useMemo(() => {
    const n = workflowSteps.length;
    if (n <= 1) return 0;
    return (activeIndex / (n - 1)) * 100;
  }, [activeIndex]);

  const toolkitGroups = useMemo(() => {
    return AI_TOOLKIT_GROUPS.map((names) =>
      names.map((name) => aiTools.find((t) => t.name === name)).filter(Boolean),
    );
  }, []);

  return (
    <Section
      id="workflow"
      eyebrow="Internship"
      title="How I Build Content?"
      subtitle="AI accelerates my workflow. Human thinking shapes the final outcome."
    >
      {/* Five-step progress + icons */}
      <div className="relative px-1 md:px-6">
        <div
          aria-hidden
          className="absolute top-[17px] right-6 left-6 z-0 hidden h-px bg-[#2a2a2a] md:block"
        />
        <div
          aria-hidden
          className="absolute top-[17px] left-6 z-[1] hidden h-px bg-[var(--color-accent-click)] transition-[width] duration-300 ease-out md:block"
          style={{
            width: `calc((100% - 3rem) * ${progressPct / 100})`,
          }}
        />

        <div className="relative z-[2] grid grid-cols-5 gap-1 sm:gap-2">
          {workflowSteps.map((step, i) => {
            const selected = activeStep === step.id;
            const Icon = stepIcons[i] ?? Search;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                className="group flex flex-col items-center text-center transition-all duration-200 ease-out"
              >
                <span
                  className={`selectable-item flex h-[34px] w-[34px] items-center justify-center rounded-full ${
                    selected ? "selected" : "unselected"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>

                <span
                  className={`mt-3 font-num text-[10px] tracking-[0.2em] transition-colors duration-200 ${
                    selected ? "text-[var(--color-accent-click)]" : "text-[#888]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-0.5 font-display text-[10px] tracking-[0.14em] uppercase transition-colors duration-200 sm:text-xs ${
                    selected
                      ? "font-semibold text-[#f5c49a]"
                      : "font-normal text-[#888]"
                  }`}
                >
                  {step.title}
                </span>

                <span
                  aria-hidden
                  className={`mt-2 h-0 w-0 border-x-[6px] border-t-[6px] border-x-transparent transition-opacity duration-200 ${
                    selected
                      ? "border-t-[var(--color-accent-click)] opacity-100"
                      : "border-t-transparent opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <ProgressDots
        className="mt-4"
        count={workflowSteps.length}
        activeIndex={activeIndex}
        onSelect={(i) => setActiveStep(workflowSteps[i].id)}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="glass mt-2 rounded-[24px] border border-[#d99a5b] p-6 md:mt-3 md:p-8"
        >
          <p className="mb-5 text-sm leading-relaxed text-primary/70 md:hidden">
            {active.summary}
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="font-display text-xs tracking-[0.2em] text-[#d99a5b] uppercase">
                Tools
              </p>
              <p className="mt-2 text-primary/85">{active.tools.join(" · ")}</p>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.2em] text-[#d99a5b] uppercase">
                Case
              </p>
              <p className="mt-2 text-primary/85">{active.case}</p>
            </div>
            <div>
              <p className="font-display text-xs tracking-[0.2em] text-[#d99a5b] uppercase">
                Outcome
              </p>
              <p className="mt-2 text-primary/85">{active.outcome}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-12">
        <h3 className="font-display text-sm tracking-[0.2em] text-[#d99a5b] uppercase">
          AI Toolkit
        </h3>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {toolkitGroups.map((group, gi) => (
            <div key={gi} className="flex flex-wrap items-center gap-3">
              {gi > 0 ? (
                <span
                  aria-hidden
                  className="mx-1 hidden h-6 w-px shrink-0 bg-[#333] sm:block"
                />
              ) : null}
              {group.map((tool) =>
                tool ? (
                  <div key={tool.name} className="group relative">
                    <CapsulePill
                      selected={pickedTools.has(tool.name)}
                      onSelectedChange={(next) => {
                        setPickedTools((prev) => {
                          const copy = new Set(prev);
                          if (next) copy.add(tool.name);
                          else copy.delete(tool.name);
                          return copy;
                        });
                      }}
                      className="normal-case tracking-normal text-sm !px-4 !py-2"
                    >
                      {tool.name}
                    </CapsulePill>
                    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-xl border border-white/10 bg-[#141414]/95 px-3 py-2 text-center text-xs leading-relaxed text-primary/80 opacity-0 shadow-xl backdrop-blur transition group-hover:opacity-100">
                      {tool.scene}
                    </span>
                  </div>
                ) : null,
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
