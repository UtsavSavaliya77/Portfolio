"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";

const PORTAL_PARTICLES = [
  { top: "10%", left: "16%", size: 4, delay: 0.2, duration: 4.4 },
  { top: "18%", left: "84%", size: 3, delay: 0.8, duration: 3.8 },
  { top: "74%", left: "12%", size: 3.5, delay: 0.4, duration: 4.8 },
  { top: "82%", left: "82%", size: 4.5, delay: 1.1, duration: 4.1 },
  { top: "48%", left: "6%", size: 3, delay: 0.6, duration: 5.0 },
  { top: "44%", left: "92%", size: 3.5, delay: 1.4, duration: 4.5 },
  { top: "28%", left: "24%", size: 2.5, delay: 0.9, duration: 3.6 },
  { top: "68%", left: "74%", size: 3, delay: 0.3, duration: 4.2 },
];

/**
 * Circular neon portal with rotating orbital rings, SVG energy arcs,
 * atmospheric aura, floating particles, and mouse parallax depth.
 */
export default function IntroPortal({
  pointer = { x: 0, y: 0 },
  exiting = false,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const ringStroke = "#C6F36B";
  const ringSecondary = "#A9D94F";
  const glowColor = "rgba(198, 243, 107, 0.26)";
  const smokeColor = "rgba(169, 217, 79, 0.18)";

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle atmospheric green smoke & ambient lighting */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={
          exiting
            ? { opacity: 0, scale: 1.8 }
            : shouldReduceMotion
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: [0.65, 0.95, 0.65],
                  scale: [0.96, 1.04, 0.96],
                  x: pointer.x * -14,
                  y: pointer.y * -14,
                }
        }
        transition={{
          opacity: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 0.4, ease: "easeOut" },
          y: { duration: 0.4, ease: "easeOut" },
        }}
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full blur-[56px] sm:h-[390px] sm:w-[390px] lg:h-[460px] lg:w-[460px]"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, ${smokeColor} 46%, transparent 74%)`,
        }}
      />

      {/* Portal frame & multi-speed orbital rings */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.45 }}
        animate={
          exiting
            ? { opacity: 0.15, scale: 2.35 }
            : {
                opacity: 1,
                scale: 1,
                x: shouldReduceMotion ? 0 : pointer.x * 10,
                y: shouldReduceMotion ? 0 : pointer.y * 10,
              }
        }
        transition={{
          duration: exiting ? 0.72 : 0.85,
          delay: exiting ? 0 : INTRO_TIMINGS.portal,
          ease: INTRO_EASE,
        }}
        className="relative flex h-[250px] w-[250px] items-center justify-center sm:h-[350px] sm:w-[350px] lg:h-[430px] lg:w-[430px]"
      >
        {/* Outer rotating orbital ring + SVG energy paths */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 440 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          animate={shouldReduceMotion ? {} : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <defs>
            <linearGradient id={`${uid}-arc-1`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={ringStroke} stopOpacity="0.95" />
              <stop offset="55%" stopColor={ringSecondary} stopOpacity="0.4" />
              <stop offset="100%" stopColor={ringStroke} stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-arc-2`} x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={ringStroke} stopOpacity="0.85" />
              <stop offset="60%" stopColor={ringSecondary} stopOpacity="0.2" />
              <stop offset="100%" stopColor={ringStroke} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Calibrated dashed outer orbit */}
          <circle
            cx="220"
            cy="220"
            r="212"
            fill="none"
            stroke={ringStroke}
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="4 10"
          />

          {/* Glowing energy trail arcs */}
          <path
            d="M 220 12 A 208 208 0 0 1 420 165"
            fill="none"
            stroke={`url(#${uid}-arc-1)`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 220 428 A 208 208 0 0 1 20 275"
            fill="none"
            stroke={`url(#${uid}-arc-2)`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Orbital energy node dots */}
          <circle cx="220" cy="12" r="4" fill={ringStroke} />
          <circle cx="220" cy="428" r="3.5" fill={ringSecondary} />
        </motion.svg>

        {/* Counter-rotating mid orbital ring */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute inset-[5%] h-[90%] w-[90%]"
          animate={shouldReduceMotion ? {} : { rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="200"
            cy="200"
            r="190"
            fill="none"
            stroke={ringSecondary}
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="18 14 4 14"
          />
          <circle
            cx="390"
            cy="200"
            r="3"
            fill={ringStroke}
            opacity="0.95"
          />
        </motion.svg>

        {/* Primary circular Neon Lime portal core */}
        <div
          className="relative flex h-[78%] w-[78%] items-center justify-center overflow-hidden rounded-full border-2 bg-bg-secondary"
          style={{
            borderColor: ringStroke,
          }}
        >
          {/* Inner radial portal depth backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, rgba(198, 243, 107, 0.26) 0%, rgba(21, 24, 21, 0.94) 74%)",
            }}
          />

          {/* Subtle pulsing inner energy ring */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.96, 1.03, 0.96], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-2.5 rounded-full border"
              style={{
                borderColor: "rgba(198, 243, 107, 0.35)",
              }}
            />
          )}

          {/* Portrait slot emerging from portal */}
          {children}
        </div>

        {/* Floating atmospheric green particles around portal */}
        {PORTAL_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              shouldReduceMotion
                ? { opacity: idx % 2 === 0 ? 0.5 : 0 }
                : {
                    opacity: [0.15, 0.85, 0.15],
                    y: [0, -10, 0],
                    scale: [0.9, 1.2, 0.9],
                  }
            }
            transition={{
              duration: p.duration,
              delay: INTRO_TIMINGS.portal + p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`pointer-events-none absolute rounded-full ${
              idx >= 5 ? "hidden sm:block" : ""
            }`}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: ringStroke,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
