"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import IntroActions from "@/components/intro/IntroActions";
import IntroPortal from "@/components/intro/IntroPortal";
import IntroProgress from "@/components/intro/IntroProgress";
import IntroSocialLinks from "@/components/intro/IntroSocialLinks";
import IntroTransition from "@/components/intro/IntroTransition";
import IntroTypography from "@/components/intro/IntroTypography";
import PortraitReveal from "@/components/intro/PortraitReveal";
import {
  INTRO_EASE,
  INTRO_REPLAY_EVENT,
  INTRO_STATE_EVENT,
  INTRO_TIMINGS,
  hasSeenIntro,
  markIntroSeen,
} from "@/components/intro/introVariants";
import Particles from "@/components/reactbits/Particles";

function getIntroSnapshot() {
  if (typeof window === "undefined") return false;
  return !hasSeenIntro();
}

function getIntroServerSnapshot() {
  return false;
}

function subscribeIntro(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(INTRO_STATE_EVENT, callback);
  window.addEventListener(INTRO_REPLAY_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_STATE_EVENT, callback);
    window.removeEventListener(INTRO_REPLAY_EVENT, callback);
  };
}

/**
 * Full-screen 16:9 cinematic welcome experience appearing once per browser
 * session on the root route before revealing the existing homepage.
 */
export default function PortfolioIntro() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const shouldShow = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );

  const [exiting, setExiting] = useState(false);
  const [exitMode, setExitMode] = useState("portal");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const enteredRef = useRef(false);

  const isHomeRoute = pathname === "/";
  const active = isHomeRoute && shouldShow;

  // Someone who lands directly on another page (e.g. a project) skips the welcome intro,
  // so it must not pop up later when they navigate back to the home page.
  useEffect(() => {
    if (!isHomeRoute) markIntroSeen();
  }, [isHomeRoute]);

  // Clear initial CSS anti-flash guard once client mounts
  useEffect(() => {
    document.documentElement.removeAttribute("data-intro-active");
  }, [active]);

  // Reset local exit flags when intro is replayed
  useEffect(() => {
    const onReplay = () => {
      enteredRef.current = false;
      setExiting(false);
      setExitMode("portal");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
  }, []);

  const enterPortfolio = useCallback(
    (mode = "portal") => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      setExitMode(mode);
      setExiting(true);

      if (shouldReduceMotion || mode === "skip") {
        requestAnimationFrame(() => {
          markIntroSeen();
        });
        return;
      }

      setTimeout(() => {
        markIntroSeen();
      }, 240);
    },
    [shouldReduceMotion]
  );

  // Keyboard Escape shortcut while intro is active (entry happens on click, not scroll)
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        enterPortfolio("skip");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, enterPortfolio]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: nx, y: ny });
  };

  return (
    <AnimatePresence>
      {active && (
        <IntroTransition mode={exitMode} exiting={exiting} onMouseMove={handleMouseMove}>
          {/* Stage 1: Atmospheric Background + Interactive Floating Particles */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: INTRO_TIMINGS.background, ease: INTRO_EASE }}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 28% 48%, rgba(198, 243, 107, 0.12), transparent 58%)",
              }}
            />
            <Particles
              particleCount={96}
              connectDistance={145}
              connectOpacity={0.22}
              className="opacity-90"
            />
          </motion.div>

          {/* Top Bar: US. monogram */}
          <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: INTRO_TIMINGS.background, ease: INTRO_EASE }}
              className="inline-flex items-center text-xl font-extrabold tracking-tight text-text sm:text-2xl"
            >
              US<span className="text-accent-text">.</span>
            </motion.span>
          </header>

          {/* Center Composition: Portal + Typography + Social Rail */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-6 sm:px-10">
            <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-8">
              {/* Left Side: Neon Portal & Portrait */}
              <div className="flex justify-center lg:col-span-5">
                <IntroPortal pointer={pointer} exiting={exiting}>
                  <PortraitReveal pointer={pointer} />
                </IntroPortal>
              </div>

              {/* Right Side: Staged Intro Typography & Actions */}
              <div className="lg:col-span-6">
                <IntroTypography />
                <IntroActions
                  onEnter={() => enterPortfolio("portal")}
                  disabled={exiting}
                />
              </div>

              {/* Far-Right Social Links Rail */}
              <div className="lg:col-span-1 lg:flex lg:justify-end">
                <IntroSocialLinks />
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-20">
            <IntroProgress exiting={exiting} />
          </div>
        </IntroTransition>
      )}
    </AnimatePresence>
  );
}
