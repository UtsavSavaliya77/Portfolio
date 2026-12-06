"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const BEAM_PATHS = [
  "M-120 -40C160 130 420 240 740 240C1060 240 1260 140 1580 20",
  "M-120 340C200 430 490 460 800 400C1110 340 1300 280 1600 420",
  "M360 -80C600 100 830 250 1120 290C1380 325 1510 260 1660 190",
];

/**
 * 21st.dev-inspired animated SVG BackgroundBeams without any background grid.
 */
export default function BackgroundBeams({ className = "" }) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const baseStroke = "rgba(160, 168, 155, 0.09)";
  const stopStart = "#A9D94F";
  const stopPeak = "#C6F36B";
  const stopEnd = "#86EFAC";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          "radial-gradient(ellipse 92% 85% at 55% 40%, black 42%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 92% 85% at 55% 40%, black 42%, transparent 100%)",
      }}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {BEAM_PATHS.map((d, index) => (
          <g key={index}>
            {/* Subtle ambient curve */}
            <path d={d} stroke={baseStroke} strokeWidth="1" />

            {/* Gliding illuminated beam */}
            {!shouldReduceMotion && (
              <path
                d={d}
                stroke={`url(#${uid}-beam-${index})`}
                strokeWidth="1.7"
                strokeLinecap="round"
                opacity={0.85}
              />
            )}
          </g>
        ))}

        <defs>
          {BEAM_PATHS.map((_, index) => {
            const duration = 6.5 + (index % 4) * 1.6;
            const delay = (index % 5) * 1.05;
            const reverse = index % 2 === 1;

            return (
              <motion.linearGradient
                key={index}
                id={`${uid}-beam-${index}`}
                gradientUnits="userSpaceOnUse"
                initial={{
                  x1: reverse ? 1560 : -320,
                  x2: reverse ? 1860 : -20,
                  y1: 20,
                  y2: 240,
                }}
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        x1: reverse ? [1560, -320] : [-320, 1560],
                        x2: reverse ? [1860, -20] : [-20, 1860],
                        y1: [0, 260],
                        y2: [180, 480],
                      }
                }
                transition={{
                  duration,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  delay,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <stop offset="0%" stopColor={stopStart} stopOpacity="0" />
                <stop offset="35%" stopColor={stopStart} stopOpacity="0.45" />
                <stop offset="65%" stopColor={stopPeak} stopOpacity="0.95" />
                <stop offset="100%" stopColor={stopEnd} stopOpacity="0" />
              </motion.linearGradient>
            );
          })}
        </defs>
      </svg>
    </div>
  );
}
