"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  subtitleClassName?: string;
  headerClassName?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  subtitleClassName = "",
  headerClassName = "",
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 border-t border-white/10 px-6 py-24 md:px-10 md:py-32 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-12 md:mb-16 ${headerClassName}`}
          >
            {eyebrow ? (
              <div className="mb-4 flex items-center gap-3">
                <span className="h-2.5 w-2.5 bg-accent" />
                <p className="text-[11px] font-medium tracking-[0.28em] text-secondary uppercase">
                  {eyebrow}
                </p>
              </div>
            ) : null}
            {title ? (
              <div className="flex items-stretch gap-4 md:gap-5">
                <div className="red-bar mt-1 hidden self-stretch md:block" />
                <h2 className="heading-lg text-[clamp(2.4rem,7vw,4.5rem)] text-primary">
                  {title}
                </h2>
              </div>
            ) : null}
            {subtitle ? (
              <p
                className={`mt-5 text-base font-normal leading-relaxed text-secondary md:ml-9 md:text-lg ${
                  subtitleClassName || "max-w-2xl"
                }`}
              >
                {subtitle}
              </p>
            ) : null}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
