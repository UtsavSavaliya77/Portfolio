"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code,
  Database,
  HardDrives,
  Wrench,
} from "@phosphor-icons/react";
import Reveal, { useSectionReveal } from "@/components/Reveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import StarBorder from "@/components/reactbits/StarBorder";
import { skillCategories } from "@/data/skills";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const categoryIcons = {
  frontend: Code,
  backend: HardDrives,
  database: Database,
  tools: Wrench,
};

function SkillCategoryCard({ category, compact }) {
  const Icon = categoryIcons[category.id] || Code;
  const { ref, isVisible, shouldReduceMotion } = useSectionReveal();

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 26, scale: 0.985 }
      }
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
    >
      <SpotlightCard className="p-6 sm:p-7 hover:border-text/25">
        <div className="flex flex-col justify-between gap-2 border-b border-border-subtle pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent-text">
              <Icon size={20} weight="duotone" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-text">{category.title}</h3>
              <p className="text-xs text-muted">{category.subtitle}</p>
            </div>
          </div>
          <span className="font-mono text-xs text-accent-text">
            {category.skills.length} technologies
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {category.skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={
                isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{
                duration: 0.42,
                delay: isVisible ? idx * 0.045 : 0,
                ease: EASE_OUT_EXPO,
              }}
              className="group rounded-xl border border-border-subtle bg-bg-secondary p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-text/25"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-text">
                  {skill.name}
                </span>
                <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  {skill.role}
                </span>
              </div>
              {!compact && (
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {skill.description}
                </p>
              )}
              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-border-subtle">
                <motion.div
                  initial={shouldReduceMotion ? false : { scaleX: 0 }}
                  animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: isVisible ? 0.1 + idx * 0.045 : 0,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-gradient-to-r from-accent to-accent-secondary"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function Skills({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <div>
      {/* Filter Tabs */}
      <Reveal y={18}>
        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          <StarBorder
            as="button"
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            radius={999}
            stars={1}
            duration={activeCategory === "all" ? 3.5 : 4.2}
            glow={0.55}
            hover="lap"
            clickPulse
            backgroundColor={
              activeCategory === "all" ? "var(--accent)" : "var(--surface)"
            }
            textColor={
              activeCategory === "all" ? "var(--on-accent)" : "var(--muted)"
            }
            borderColor={
              activeCategory === "all" ? "var(--accent)" : "var(--border-subtle)"
            }
            color={activeCategory === "all" ? "#ffffff" : undefined}
            className="px-4 py-2 text-xs font-semibold transition-colors hover:!text-accent-text aria-pressed:hover:!text-on-accent"
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="skills-filter-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-[1px] z-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">All Stack</span>
          </StarBorder>

          {skillCategories.map((category) => {
            const active = activeCategory === category.id;
            return (
              <StarBorder
                key={category.id}
                as="button"
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category.id)}
                radius={999}
                stars={1}
                duration={active ? 3.5 : 4.2}
                glow={0.55}
                hover="lap"
                clickPulse
                backgroundColor={active ? "var(--accent)" : "var(--surface)"}
                textColor={active ? "var(--on-accent)" : "var(--muted)"}
                borderColor={active ? "var(--accent)" : "var(--border-subtle)"}
                color={active ? "#ffffff" : undefined}
                className="px-4 py-2 text-xs font-semibold transition-colors hover:!text-accent-text aria-pressed:hover:!text-on-accent"
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-[1px] z-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">
                  {category.title.split(" ")[0]}
                </span>
              </StarBorder>
            );
          })}
        </div>
      </Reveal>

      {/* Category Grid */}
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="space-y-8"
        >
          {visibleCategories.map((category) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              compact={compact}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
