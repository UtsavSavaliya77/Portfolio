"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, GithubLogo, Globe } from "@phosphor-icons/react";
import ProjectPreviewCarousel from "@/components/ProjectPreviewCarousel";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export default function ProjectCard({ project, index = 0, featured = false }) {
  return (
    <Reveal y={26} delay={(index % 2) * 0.08} className={`h-full ${featured ? "md:col-span-2" : ""}`}>
      <SpotlightCard className="group flex h-full flex-col hover:border-text/25">
        <article className={`flex h-full flex-col ${featured ? "lg:flex-row" : ""}`}>
          {/* Visual Auto-Scroll Preview Carousel */}
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="VIEW"
            className={`relative block aspect-[1900/970] w-full overflow-hidden border-b border-border-subtle bg-bg-secondary ${featured ? "lg:aspect-auto lg:w-[62%] lg:shrink-0 lg:border-b-0 lg:border-r" : ""}`}
          >
            <ProjectPreviewCarousel project={project} staggerIndex={index} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

            <span
              aria-hidden="true"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-text opacity-0 transition-all duration-300 group-hover:border-text/30 group-hover:opacity-100"
            >
              <ArrowUpRight size={15} weight="bold" />
            </span>
          </Link>

          {/* Card Body */}
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            {featured && (
              <span className="mb-3 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Featured Project
              </span>
            )}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-text sm:text-2xl">
                  <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Role & Context */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md border border-accent/35 bg-accent/12 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-text">
                Role: {project.role}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {project.contextLabel}
              </span>
            </div>

            <p className={`mt-3.5 text-sm leading-relaxed text-muted`}>
              {project.shortDescription}
            </p>

            {/* Tech Stack Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-[11px] text-text/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-text transition-colors hover:text-accent-text"
                >
                  <span>View Details</span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <div className="flex items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-accent/12 px-3.5 py-1.5 text-xs font-semibold text-accent-text transition-colors hover:bg-accent hover:text-on-accent"
                    >
                      <Globe size={14} weight="duotone" />
                      <span>Live Website</span>
                      <ArrowUpRight size={12} weight="bold" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent-text"
                    >
                      <GithubLogo size={14} weight="duotone" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  );
}
