"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import RotatingRole from "@/components/RotatingRole";
import {
  ArrowRight,
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from "@phosphor-icons/react";

import HeroParticles from "@/components/three/HeroParticles";
import BlurText from "@/components/reactbits/BlurText";
import Particles from "@/components/reactbits/Particles";
import SplitText from "@/components/reactbits/SplitText";
import StarBorder from "@/components/reactbits/StarBorder";
import AnimatedButton from "@/components/ui/AnimatedButton";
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
    color: "#a3e635",
    image: "/images/tech/tailwind.svg",
  },
  {
    id: "typescript",
    name: "TypeScript",
    role: "Type Safety · Scalable frontend & API contracts",
    color: "#fde047",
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
    color: "#86efac",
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
    color: "#a3e635",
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

const roles = ["Full Stack Developer", "React & Next.js Developer", "Django & Node.js Developer"];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-5, 5]);
  const rotateX = useTransform(sy, [-1, 1], [4, -4]);

  return (
    <section
      id="home"
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative isolate overflow-hidden border-b border-border-subtle"
    >
      <Particles particleCount={90} className="opacity-70" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-9rem)] max-w-6xl items-center gap-6 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:py-16">
        <motion.div
          className="relative z-20 min-w-0 lg:col-span-6"
          style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="mb-7"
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

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mb-4 font-mono text-sm uppercase tracking-[0.22em] text-muted"
          >
            {siteConfig.name} <span className="mx-2 text-accent">/</span> <RotatingRole items={roles} />
          </motion.p>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-text sm:text-5xl lg:text-[3.35rem]">
            <SplitText text="I build" delay={45} initialDelay={0.2} immediate />{" "}
            <BlurText
              text="digital experiences"
              delay={55}
              initialDelay={0.32}
              immediate
              className="text-gradient"
            />{" "}
            <SplitText text="that make an" delay={45} initialDelay={0.44} immediate />{" "}
            <BlurText
              text="impact."
              delay={55}
              initialDelay={0.54}
              immediate
              className="text-gradient"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {siteConfig.intro}
          </motion.p>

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

            <div className="flex items-center gap-2.5 pl-1">
              {[
                { href: siteConfig.githubUrl, label: "GitHub Profile", Icon: GithubLogo },
                { href: siteConfig.linkedinUrl, label: "LinkedIn Profile", Icon: LinkedinLogo },
              ].map(({ href, label, Icon }) => (
                <StarBorder
                  key={label}
                  as="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  radius={999}
                  stars={1}
                  duration={3.8}
                  glow={0.55}
                  hover="lap"
                  clickPulse
                  className="h-11 w-11 p-0 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  <Icon size={19} weight="duotone" />
                </StarBorder>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right: bounded interactive 3D scene (never overlaps the copy) */}
        <div className="relative min-w-0 lg:col-span-6">
          <HeroParticles />
        </div>
        <a
          href="#about"
          aria-label="Scroll to about section"
          className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted sm:flex"
        >
          Scroll
          <span className="relative h-8 w-5 rounded-full border border-border-subtle">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-accent [animation:scroll-cue_1.8s_ease-in-out_infinite]" />
          </span>
        </a>
      </div>

      <div className="relative z-10 border-t border-border-subtle bg-bg-secondary/80 py-6 sm:py-7">
        <OrbitMarquee people={tickerItems} label="Core Technology Stack" />
      </div>
    </section>
  );
}
