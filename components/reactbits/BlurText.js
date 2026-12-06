"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * React Bits-inspired BlurText component adapted for Next.js + Framer Motion.
 * Uses align-top on word spans so line boxes match SplitText pixel-for-pixel.
 */
export default function BlurText({
  text = "",
  delay = 45,
  className = "",
  animateBy = "words",
  direction = "bottom",
  initialDelay = 0,
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const cleanText = text.trim();
  const elements =
    animateBy === "words"
      ? cleanText.split(/\s+/).filter(Boolean)
      : cleanText.split("");
  const yOffset = direction === "top" ? -16 : 16;

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline ${className}`}>
      {elements.map((segment, index) => {
        const animationProps = immediate
          ? {
              initial: { filter: "blur(8px)", opacity: 0, y: yOffset },
              animate: { filter: "blur(0px)", opacity: 1, y: 0 },
            }
          : {
              initial: { filter: "blur(8px)", opacity: 0, y: yOffset },
              whileInView: { filter: "blur(0px)", opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.05 },
            };

        return (
          <Fragment key={`${segment}-${index}`}>
            <motion.span
              {...animationProps}
              transition={{
                duration: 0.52,
                delay: initialDelay + (index * delay) / 1000,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block align-top"
            >
              {segment === " " ? "\u00A0" : segment}
            </motion.span>
            {animateBy === "words" && index < elements.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </span>
  );
}
