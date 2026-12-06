"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from "@phosphor-icons/react";
import HeroTerminalCard from "@/components/HeroTerminalCard";
import BlurText from "@/components/reactbits/BlurText";
import Particles from "@/components/reactbits/Particles";
import SplitText from "@/components/reactbits/SplitText";
import StarBorder from "@/components/reactbits/StarBorder";
import AnimatedButton from "@/components/ui/AnimatedButton";
import BackgroundBeams from "@/components/ui/BackgroundBeams";
import { OrbitMarquee } from "@/components/ui/orbit-card";
import { siteConfig } from "@/data/site";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const tickerItems = [
  {
    id: "react",
    name: "React.js",
    role: "UI Library · Component architecture & hooks",
    color: "#61DAFB",
    image: "/images/tech/react.svg",
  },
  {
    id: "nextjs",
    name: "Next.js",
    role: "Full-Stack Framework · App Router & SSR",
    color: "#C6F36B",
    image: "/images/tech/nextjs.svg",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    role: "Design System · Responsive utility styling",
    color: "#38BDF8",
    image: "/images/tech/tailwind.svg",
  },
  {
    id: "typescript",
    name: "TypeScript",
    role: "Type Safety · Scalable frontend & API contracts",
    color: "#3178C6",
    image: "/images/tech/typescript.svg",
  },
  {
    id: "javascript",
    name: "JavaScript",
    role: "Core Language · ES6+, DOM & async flows",
    color: "#EAB308",
    image: "/images/tech/javascript.svg",
  },
  {
    id: "python",
    name: "Python",
    role: "Backend Language · Automation & data logic",
    color: "#3776AB",
    image: "/images/tech/python.svg",
  },
  {
    id: "django",
    name: "Django",
    role: "Web Framework · ORM, auth & REST APIs",
    color: "#22C55E",
    image: "/images/tech/django.svg",
  },
  {
    id: "nodejs",
    name: "Node.js",
    role: "Server Runtime · Scalable API services",
    color: "#68A063",
    image: "/images/tech/nodejs.svg",
  },
  {
    id: "express",
    name: "Express.js",
    role: "Backend Layer · Middleware & REST routing",
    color: "#A9D94F",
    image: "/images/tech/express.svg",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    role: "Relational DB · Structured schemas & queries",
    color: "#4169E1",
    image: "/images/tech/postgresql.svg",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    role: "NoSQL Database · Document data modeling",
    color: "#47A248",
    image: "/images/tech/mongodb.svg",
  },
  {
    id: "git",
    name: "Git & GitHub",
    role: "Version Control · Branching & code reviews",
    color: "#F05032",
    image: "/images/tech/git.svg",
  },
  {
    id: "cursor",
    name: "Cursor",
    role: "Code Editor · Fast refactoring & navigation",
    color: "#38BDF8",
    image: "/images/tech/cursor.svg",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    role: "Agentic IDE · Workflow & code automation",
    color: "#C6F36B",
    image: "/images/tech/antigravity.svg",
  },
  {
    id: "claude",
    name: "Claude",
    role: "Coding Assistant · Architecture & code review",
    color: "#D97757",
    image: "/images/tech/claude.svg",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 relative overflow-hidden border-b border-border-subtle bg-bg"
    >
      {/* 21st.dev BackgroundBeams + React Bits Interactive Particles */}
      <BackgroundBeams className="opacity-80" />
      <Particles particleCount={110} className="opacity-90" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="min-w-0 lg:col-span-7">
            {/* Availability StarBorder */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="mb-7 flex flex-wrap items-center gap-3.5"
            >
              <StarBorder
                as="div"
                radius={999}
                duration={5.5}
                stars={1}
                glow={0.55}
                hover="brighten"
                clickPulse={false}
                className="px-3.5 py-1.5 text-xs font-medium"
              >
                <span className="inline-flex items-center gap-2 text-xs font-medium text-accent-text">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {siteConfig.availabilityText}
                </span>
              </StarBorder>
            </motion.div>

            {/* Name + Animated Display Headline (React Bits SplitText & BlurText) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mb-3 text-base font-semibold tracking-wide text-text/90 sm:text-lg"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent bg-clip-text font-bold text-transparent">
                {siteConfig.name}
              </span>
              <span className="mx-2.5 text-muted">—</span>
              <span className="font-mono text-sm uppercase tracking-wider text-accent-text">
                {siteConfig.role}
              </span>
            </motion.p>

            <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-text sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              <SplitText text="I build" delay={45} initialDelay={0.2} immediate />{" "}
              <BlurText
                text="digital experiences"
                delay={55}
                initialDelay={0.32}
                immediate
                className="text-accent-text"
              />{" "}
              <SplitText
                text="that make an"
                delay={45}
                initialDelay={0.44}
                immediate
              />{" "}
              <BlurText
                text="impact."
                delay={55}
                initialDelay={0.54}
                immediate
                className="text-accent-text"
              />
            </h1>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed"
            >
              {siteConfig.intro}
            </motion.p>

            {/* Animated CTA Buttons + Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <AnimatedButton href="#projects" variant="primary">
                <span>View Projects</span>
                <ArrowRight
                  size={17}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </AnimatedButton>

              <AnimatedButton href="#contact" variant="secondary">
                <PaperPlaneTilt size={17} weight="duotone" className="text-accent-text" />
                <span>Contact Me</span>
                <ArrowUpRight
                  size={15}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </AnimatedButton>

              {/* Social Links */}
              <div className="flex items-center gap-2.5 pl-1">
                <StarBorder
                  as="a"
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  radius={999}
                  stars={1}
                  duration={3.8}
                  glow={0.55}
                  hover="lap"
                  clickPulse
                  className="h-11 w-11 p-0 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  <GithubLogo size={19} weight="duotone" />
                </StarBorder>
                <StarBorder
                  as="a"
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  radius={999}
                  stars={1}
                  duration={3.8}
                  glow={0.55}
                  hover="lap"
                  clickPulse
                  className="h-11 w-11 p-0 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  <LinkedinLogo size={19} weight="duotone" />
                </StarBorder>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Developer Terminal / Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: EASE_OUT_EXPO }}
            className="min-w-0 lg:col-span-5"
          >
            <HeroTerminalCard />
          </motion.div>
        </div>
      </div>

      {/* Interactive Orbit Card Stack Marquee */}
      <div className="relative z-10 border-t border-border-subtle bg-bg-secondary/80 py-6 sm:py-7">
        <OrbitMarquee people={tickerItems} label="Core Technology Stack" />
      </div>
    </section>
  );
}
