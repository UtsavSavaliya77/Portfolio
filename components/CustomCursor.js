"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener("change", updateEnabled);
    return () => mediaQuery.removeEventListener("change", updateEnabled);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target;
      if (!(target instanceof Element)) return;

      const cursorTarget = target.closest("[data-cursor]");
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute("data-cursor") || "");
        setIsHovering(true);
        return;
      }

      const interactive = target.closest("a, button, input, textarea, [role='button']");
      if (interactive) {
        setCursorText("");
        setIsHovering(true);
        return;
      }

      setCursorText("");
      setIsHovering(false);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const handleEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  const badgeBg = "rgba(198, 243, 107, 0.94)";
  const hoverBg = "rgba(198, 243, 107, 0.14)";
  const idleBg = "rgba(198, 243, 107, 0)";
  const activeBorder = "rgba(198, 243, 107, 0.85)";
  const idleBorder = "rgba(233, 240, 228, 0.35)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorText ? 72 : isHovering ? 42 : 24,
          height: cursorText ? 72 : isHovering ? 42 : 24,
          backgroundColor: cursorText ? badgeBg : isHovering ? hoverBg : idleBg,
          borderColor: cursorText || isHovering ? activeBorder : idleBorder,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border"
      >
        {cursorText && (
          <span className="font-mono text-[10px] font-bold tracking-wider text-on-accent">
            {cursorText}
          </span>
        )}
      </motion.div>

      {!cursorText && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
        />
      )}
    </div>
  );
}
