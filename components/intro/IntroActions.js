"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import StarBorder from "@/components/reactbits/StarBorder";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";

/**
 * Interactive intro CTA ("Enter My Digital World") powered by React Bits StarBorder
 * with orbiting star trails, hover lap, click pulse, and animated click cue.
 */
export default function IntroActions({ onEnter, disabled = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: INTRO_TIMINGS.cta, ease: INTRO_EASE }}
      className="mt-7 flex flex-col items-center gap-4 sm:mt-8 sm:flex-row sm:flex-wrap lg:justify-start"
    >
      <StarBorder
        as="button"
        type="button"
        onClick={onEnter}
        disabled={disabled}
        radius={999}
        stars={2}
        duration={3.4}
        thickness={1.5}
        glow={0.7}
        sparkle
        hover="lap"
        clickPulse
        backgroundColor="var(--accent)"
        textColor="var(--on-accent)"
        borderColor="var(--accent)"
        color="#ffffff"
        trailColor="#e9f0e4"
        className="group w-full px-7 py-3.5 text-sm font-bold tracking-wide transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-80 sm:w-auto"
      >
        <span className="relative z-10 inline-flex items-center gap-2.5">
          <span>Enter My Digital World</span>
          <ArrowRight
            size={17}
            weight="bold"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </StarBorder>

      <motion.span
        animate={
          shouldReduceMotion
            ? { opacity: 0.85 }
            : { opacity: [0.48, 1, 0.48], x: [0, 3, 0] }
        }
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="select-none font-mono text-[11px] uppercase tracking-[0.22em] text-accent-text/90"
      >
        Click to Enter
      </motion.span>
    </motion.div>
  );
}
