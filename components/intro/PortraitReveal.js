"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";
import { siteConfig } from "@/data/site";

/**
 * Reveals the developer portrait inside the neon portal using a circular
 * clip-path mask, gentle zoom, subtle cursor parallax, and rim lighting.
 */
export default function PortraitReveal({ pointer = { x: 0, y: 0 } }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, clipPath: "circle(75% at 50% 50%)" }
          : { opacity: 0, clipPath: "circle(0% at 50% 50%)", scale: 1.08 }
      }
      animate={{
        opacity: 1,
        clipPath: "circle(75% at 50% 50%)",
        scale: 1,
        x: shouldReduceMotion ? 0 : pointer.x * -7,
        y: shouldReduceMotion ? 0 : pointer.y * -5,
      }}
      transition={{
        opacity: { duration: 0.6, delay: INTRO_TIMINGS.portrait, ease: INTRO_EASE },
        clipPath: { duration: 0.9, delay: INTRO_TIMINGS.portrait, ease: INTRO_EASE },
        scale: { duration: 1.0, delay: INTRO_TIMINGS.portrait, ease: INTRO_EASE },
        x: { duration: 0.35, ease: "easeOut" },
        y: { duration: 0.35, ease: "easeOut" },
      }}
      className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-full"
    >
      <motion.img
        src={siteConfig.avatarUrl}
        alt={siteConfig.name}
        loading="eager"
        draggable={false}
        animate={shouldReduceMotion ? {} : { scale: [1, 1.03, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="h-[96%] w-[96%] select-none object-cover object-top"
      />

      {/* Subtle lower portal blend so the portrait feels grounded inside the ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4"
        style={{
          background:
            "linear-gradient(to top, rgba(16, 17, 16, 0.78), transparent)",
        }}
      />
    </motion.div>
  );
}
