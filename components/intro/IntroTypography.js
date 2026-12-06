"use client";

import { motion, useReducedMotion } from "framer-motion";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import SplitText from "@/components/reactbits/SplitText";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";

/**
 * Staged typographic reveal for the Portfolio Intro right-hand column.
 */
export default function IntroTypography() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="text-center lg:text-left">
      {/* Eyebrow */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: INTRO_TIMINGS.eyebrow, ease: INTRO_EASE }}
        className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <DecryptedText
          text="WELCOME TO MY PORTFOLIO"
          speed={28}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent-text"
        />
      </motion.div>

      {/* Main Heading */}
      <h1 className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-text sm:mt-5 sm:text-4xl md:text-5xl xl:text-[3.4rem]">
        <span className="block">
          <SplitText
            text="A"
            delay={35}
            initialDelay={INTRO_TIMINGS.heading}
            immediate
          />{" "}
          <BlurText
            text="Creative"
            delay={45}
            initialDelay={INTRO_TIMINGS.heading + 0.08}
            immediate
            className="text-accent-text"
          />{" "}
          <SplitText
            text="Mind."
            delay={35}
            initialDelay={INTRO_TIMINGS.heading + 0.16}
            immediate
          />
        </span>
        <span className="mt-1 block">
          <SplitText
            text="A Developer's"
            delay={35}
            initialDelay={INTRO_TIMINGS.heading + 0.22}
            immediate
          />{" "}
          <BlurText
            text="Vision."
            delay={45}
            initialDelay={INTRO_TIMINGS.heading + 0.34}
            immediate
            className="text-accent-text"
          />
        </span>
      </h1>

      {/* Identity & Role Badge */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: INTRO_TIMINGS.identity, ease: INTRO_EASE }}
        className="mt-5 flex flex-col items-center gap-2.5 sm:mt-6 lg:items-start"
      >
        <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 lg:justify-start">
          <span className="text-sm font-medium text-muted sm:text-base">
            Hi, I&apos;m
          </span>
          <span className="text-lg font-extrabold tracking-tight text-text sm:text-2xl">
            UTSAV{" "}
            <span className="text-accent-text">SAVALIYA.</span>
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 font-mono text-xs font-medium text-text/90">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Full Stack Developer
        </span>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: INTRO_TIMINGS.identity + 0.14, ease: INTRO_EASE }}
        className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base lg:mx-0"
      >
        Turning ideas into interactive digital experiences with modern
        technologies.
      </motion.p>
    </div>
  );
}
