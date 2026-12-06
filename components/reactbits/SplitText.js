"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * React Bits-inspired SplitText component using masked line/word reveals.
 * Uses align-top so overflow-hidden does not shift the inline-block baseline upward.
 */
export default function SplitText({
  text = "",
  className = "",
  delay = 35,
  initialDelay = 0,
  splitType = "words",
  immediate = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const cleanText = text.trim();
  const segments =
    splitType === "chars"
      ? cleanText.split("")
      : cleanText.split(/\s+/).filter(Boolean);

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline ${className}`}>
      {segments.map((part, idx) => {
        const motionProps = immediate
          ? {
              initial: { y: "105%", opacity: 0 },
              animate: { y: "0%", opacity: 1 },
            }
          : {
              initial: { y: "105%", opacity: 0 },
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: 0.05 },
            };

        return (
          <Fragment key={`${part}-${idx}`}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-top">
              <motion.span
                {...motionProps}
                transition={{
                  duration: 0.55,
                  delay: initialDelay + (idx * delay) / 1000,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block align-top"
              >
                {part === " " ? "\u00A0" : part}
              </motion.span>
            </span>
            {splitType === "words" && idx < segments.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </span>
  );
}
