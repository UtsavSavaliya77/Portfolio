"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  INTRO_REPLAY_EVENT,
  INTRO_STATE_EVENT,
  hasSeenIntro,
} from "@/components/intro/introVariants";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
const DEFAULT_ROOT_MARGIN = "0px 0px -10% 0px";

function subscribeIntroState(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(INTRO_STATE_EVENT, callback);
  window.addEventListener(INTRO_REPLAY_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_STATE_EVENT, callback);
    window.removeEventListener(INTRO_REPLAY_EVENT, callback);
  };
}

function getIntroReadySnapshot() {
  return hasSeenIntro();
}

function getIntroReadyServerSnapshot() {
  return false;
}

/**
 * Observes when an element enters the viewport trigger zone.
 * On the root route, waits until the intro overlay is dismissed so sections
 * never animate during initial refresh/load behind the intro.
 */
export function useSectionReveal({
  threshold = 0.06,
  rootMargin = DEFAULT_ROOT_MARGIN,
} = {}) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const introSeen = useSyncExternalStore(
    subscribeIntroState,
    getIntroReadySnapshot,
    getIntroReadyServerSnapshot
  );

  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  const canObserve = pathname !== "/" || introSeen;

  // Next.js (Cache Components) keeps a page mounted-but-hidden when you navigate away and
  // restores it on Back. Its DOM styles are reset but React state is kept, which left the
  // sections stuck invisible. Resetting here lets the reveal run again when the page returns.
  useLayoutEffect(() => {
    return () => setRevealed(false);
  }, []);

  useEffect(() => {
    if (!canObserve || shouldReduceMotion || revealed) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const rafId = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [canObserve, revealed, rootMargin, shouldReduceMotion, threshold]);

  return {
    ref,
    isVisible: Boolean(shouldReduceMotion || revealed),
    shouldReduceMotion: Boolean(shouldReduceMotion),
  };
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  duration = 0.6,
  threshold = 0.06,
  rootMargin = DEFAULT_ROOT_MARGIN,
}) {
  const { ref, isVisible, shouldReduceMotion } = useSectionReveal({
    threshold,
    rootMargin,
  });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, rotateX: 16, z: -90, scale: 0.97 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, rotateX: 0, z: 0, scale: 1 }
          : { opacity: 0, y, rotateX: 16, z: -90, scale: 0.97 }
      }
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.08,
  delayChildren = 0.05,
  threshold = 0.06,
  rootMargin = DEFAULT_ROOT_MARGIN,
}) {
  const { ref, isVisible, shouldReduceMotion } = useSectionReveal({
    threshold,
    rootMargin,
  });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", y = 22 }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, rotateX: 14, z: -70, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          z: 0,
          scale: 1,
          transition: { duration: 0.55, ease: EASE_OUT_EXPO },
        },
      }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
