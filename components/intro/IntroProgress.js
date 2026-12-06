"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";

/**
 * Bottom intro progress bar showing "Creative Developer", animated progress line,
 * and stage counter ("01 / 02" -> "02 / 02").
 */
export default function IntroProgress({ exiting = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: INTRO_TIMINGS.footer, ease: INTRO_EASE }}
      className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 pb-5 pt-3 sm:gap-6 sm:px-10 sm:pb-7"
    >
      <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        Creative Developer
      </span>

      <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-border-subtle">
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: exiting ? 1 : 0.62 }}
          transition={{
            duration: exiting ? 0.35 : 1.35,
            delay: exiting ? 0 : INTRO_TIMINGS.portal,
            ease: INTRO_EASE,
          }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-accent via-accent-secondary to-accent"
        />
      </div>

      <span className="shrink-0 font-mono text-xs font-semibold tracking-widest text-text">
        <span className="text-accent-text">{exiting ? "02" : "01"}</span>
        <span className="mx-1 text-muted">/</span>
        <span className="text-muted">02</span>
      </span>
    </motion.div>
  );
}
