"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CapsulePill } from "@/components/ui/CapsulePill";

interface DetailLayoutProps {
  label: string;
  title: string;
  subtitle?: string;
  cover: string;
  children: ReactNode;
}

export function DetailLayout({
  label,
  title,
  subtitle,
  cover,
  children,
}: DetailLayoutProps) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AmbientBackground />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8 md:px-10 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <CapsulePill
            href="/"
            className="normal-case tracking-normal text-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to Player
          </CapsulePill>
        </motion.div>

        <div className="mt-8 grid flex-1 gap-10 lg:grid-cols-[minmax(280px,420px)_1fr] lg:items-start lg:gap-14">
          <motion.div
            className="relative aspect-square w-full overflow-hidden rounded-[28px] album-shadow-strong"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={cover}
              alt={title}
              fill
              className="object-cover"
              sizes="420px"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="pb-16"
          >
            <p className="font-display text-[11px] font-semibold tracking-[0.28em] text-secondary uppercase">
              {label}
            </p>
            <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-primary md:text-5xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 max-w-xl text-base leading-relaxed text-secondary md:text-lg">
                {subtitle}
              </p>
            ) : null}

            <div className="mt-10 space-y-8 text-primary/80">{children}</div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
