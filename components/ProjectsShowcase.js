"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, FolderOpen, GraduationCap } from "@phosphor-icons/react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import StarBorder from "@/components/reactbits/StarBorder";
import { projectCategories } from "@/data/projects";

const SECTION_META = {
  professional: {
    title: "Professional Projects",
    subtitle:
      "Production e-commerce and web interfaces built during my Software Engineer Internship at Digi Trend One Stop Branding Solution.",
    icon: Briefcase,
  },
  academic: {
    title: "Academic Projects",
    subtitle:
      "Full-stack applications developed as part of my Computer Science Engineering coursework.",
    icon: GraduationCap,
  },
};

function EmptyCategoryState({ categoryLabel, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle bg-surface px-6 py-14 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/35 bg-accent/12 text-accent-text">
        <FolderOpen size={24} weight="duotone" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-text">
        No {categoryLabel} Projects Listed Yet
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        Independent personal builds are kept strictly separate from company and
        academic projects. New personal projects will appear here as they are
        published.
      </p>
      {onReset && (
        <StarBorder
          as="button"
          type="button"
          onClick={onReset}
          radius={999}
          stars={1}
          duration={4}
          glow={0.55}
          hover="lap"
          clickPulse
          backgroundColor="color-mix(in srgb, var(--accent) 12%, var(--surface))"
          textColor="var(--accent-text)"
          borderColor="color-mix(in srgb, var(--accent) 45%, transparent)"
          className="mt-6 px-5 py-2.5 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
        >
          View All Projects
        </StarBorder>
      )}
    </motion.div>
  );
}

export default function ProjectsShowcase({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter(
          (project) => project.categoryType === selectedCategory
        );

  const groupedSections = ["professional", "academic"]
    .map((key) => ({
      key,
      ...SECTION_META[key],
      items: projects.filter((project) => project.categoryType === key),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <div>
      {/* Interactive Category Filter */}
      <Reveal y={18}>
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <StarBorder
                key={cat.id}
                as="button"
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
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
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-[1px] z-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </StarBorder>
            );
          })}
        </div>

        <p className="font-mono text-xs text-muted">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        </div>
      </Reveal>

      {/* Category Views */}
      <AnimatePresence initial={false} mode="wait">
        {selectedCategory === "all" ? (
          <motion.div
            key="all-sections"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-16"
          >
            {groupedSections.map((section) => {
              const Icon = section.icon;
              return (
                <section key={section.key} aria-labelledby={`heading-${section.key}`}>
                  <Reveal y={20}>
                    <div className="mb-7 flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
                      <div>
                        <div className="flex items-center gap-2.5 text-accent-text">
                          <Icon size={18} weight="duotone" />
                          <h2
                            id={`heading-${section.key}`}
                            className="text-2xl font-bold tracking-tight text-text sm:text-3xl"
                          >
                            {section.title}
                          </h2>
                        </div>
                        <p className="mt-2 max-w-2xl text-sm text-muted">
                          {section.subtitle}
                        </p>
                      </div>
                      <span className="self-start rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-xs text-accent-text sm:self-auto">
                        {section.items.length}{" "}
                        {section.items.length === 1 ? "Project" : "Projects"}
                      </span>
                    </div>
                  </Reveal>

                  {section.items.length > 0 ? (
                    <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                      {section.items.map((project, index) => (
                        <ProjectCard
                          key={project.slug}
                          project={project}
                          index={index}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyCategoryState categoryLabel="Personal" />
                  )}
                </section>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {(() => {
              const meta = SECTION_META[selectedCategory];
              const Icon = meta.icon;
              return (
                <>
                  <div className="mb-7 flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
                    <div>
                      <div className="flex items-center gap-2.5 text-accent-text">
                        <Icon size={18} weight="duotone" />
                        <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
                          {meta.title}
                        </h2>
                      </div>
                      <p className="mt-2 max-w-2xl text-sm text-muted">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  {filteredProjects.length > 0 ? (
                    <motion.div
                      layout
                      className="grid grid-cols-1 gap-7 md:grid-cols-2"
                    >
                      {filteredProjects.map((project, index) => (
                        <ProjectCard
                          key={project.slug}
                          project={project}
                          index={index}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <EmptyCategoryState
                      categoryLabel={meta.title.replace(" Projects", "")}
                      onReset={() => setSelectedCategory("all")}
                    />
                  )}
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
