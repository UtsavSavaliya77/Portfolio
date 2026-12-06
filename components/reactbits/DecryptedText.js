"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_";

/**
 * React Bits DecryptedText adaptation.
 * Scrambles characters and reveals target text smoothly on mount or hover.
 */
export default function DecryptedText({
  text = "",
  speed = 36,
  maxIterations = 8,
  characters = DEFAULT_CHARS,
  className = "",
  animateOnHover = true,
  animateOnMount = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef(null);

  const runScramble = useCallback(() => {
    if (shouldReduceMotion) {
      setDisplayText(text);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);

    let iteration = 0;
    const totalSteps = text.length + maxIterations;

    timerRef.current = setInterval(() => {
      iteration += 1;
      const revealedCount = Math.max(0, iteration - 2);

      const nextText = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < revealedCount) return text[idx];
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join("");

      setDisplayText(nextText);

      if (iteration >= totalSteps) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplayText(text);
      }
    }, speed);
  }, [characters, maxIterations, shouldReduceMotion, speed, text]);

  useEffect(() => {
    if (!animateOnMount || shouldReduceMotion) return;
    const startTimer = setTimeout(() => runScramble(), 80);
    return () => {
      clearTimeout(startTimer);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [animateOnMount, runScramble, shouldReduceMotion]);

  return (
    <span
      onMouseEnter={animateOnHover ? runScramble : undefined}
      className={className}
    >
      {displayText}
    </span>
  );
}
