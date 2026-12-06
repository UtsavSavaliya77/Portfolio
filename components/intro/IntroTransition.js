"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INTRO_EASE } from "@/components/intro/introVariants";

/**
 * Full-viewport overlay container orchestrating either the expanding circular
 * portal transition ("portal") or an immediate fade ("skip").
 */
export default function IntroTransition({
  mode = "portal",
  exiting = false,
  onMouseMove,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();

  const exitProps =
    shouldReduceMotion || mode === "skip"
      ? {
          opacity: 0,
          transition: { duration: shouldReduceMotion ? 0.08 : 0.28, ease: INTRO_EASE },
        }
      : {
          opacity: 0,
          scale: 1.05,
          clipPath: "circle(0% at 32% 50%)",
          transition: { duration: 0.72, ease: INTRO_EASE },
        };

  return (
    <motion.section
      key="portfolio-intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Introduction"
      data-intro-exiting={exiting ? "1" : "0"}
      onMouseMove={onMouseMove}
      initial={{ opacity: 1, clipPath: "circle(150% at 50% 50%)" }}
      animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 50% 50%)" }}
      exit={exitProps}
      className={`fixed inset-0 z-[90] flex flex-col justify-between overflow-x-hidden overflow-y-auto overscroll-none bg-bg text-text ${
        exiting ? "pointer-events-none" : ""
      }`}
    >
      {children}
    </motion.section>
  );
}
