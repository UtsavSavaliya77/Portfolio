"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { hasSeenIntro } from "@/components/intro/introVariants";

export default function Preloader() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let delayMs = shouldReduceMotion ? 0 : 380;

    try {
      const introSeen = hasSeenIntro();
      const alreadyShown = sessionStorage.getItem("utsav_preloader_shown");
      if (pathname === "/" && !introSeen) {
        delayMs = 0;
        sessionStorage.setItem("utsav_preloader_shown", "1");
      } else if (alreadyShown) {
        delayMs = 0;
      } else {
        sessionStorage.setItem("utsav_preloader_shown", "1");
      }
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [pathname, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0.05 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3.5"
          >
            <div className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
              utsav<span className="text-accent-text">.</span>
            </div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-border-subtle">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-accent to-accent-secondary"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              Full Stack Developer
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
