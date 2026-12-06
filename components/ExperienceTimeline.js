"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Buildings,
  CalendarBlank,
  CheckCircle,
  Code,
  Globe,
} from "@phosphor-icons/react";
import Reveal, { StaggerGroup, StaggerItem } from "@/components/Reveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { workExperience } from "@/data/experience";

export default function ExperienceTimeline() {
  return (
    <div className="relative ml-2 border-l border-border-subtle pl-6 sm:ml-4 sm:pl-10">
      {workExperience.map((item, idx) => (
        <Reveal
          key={item.id}
          y={26}
          delay={idx * 0.08}
          className="relative mb-10 last:mb-0"
        >
          <article>
          {/* Timeline Node */}
          <span
            aria-hidden="true"
            className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[49px] ${
              item.isLatest
                ? "border-accent bg-bg"
                : "border-border-subtle bg-bg"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isLatest ? "bg-accent" : "bg-muted"
              }`}
            />
          </span>

          {/* Experience Card */}
          <SpotlightCard
            className={`p-6 sm:p-8 hover:border-text/25 ${
              item.isLatest ? "border-accent/45" : ""
            }`}
          >
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 lg:flex-row lg:items-start">
              <div className="flex items-start gap-4">
                {item.logo && (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {item.isLatest && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-accent/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Latest Role
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-[11px] text-text/85">
                      <Briefcase size={13} weight="duotone" className="text-accent-text" />
                      {item.employmentType}
                    </span>
                  </div>

                  <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-text sm:text-3xl">
                    {item.role}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                    <span className="inline-flex items-center gap-2 font-semibold text-text/90">
                      <Buildings size={16} weight="duotone" className="text-accent-text" />
                      {item.company}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                      <CalendarBlank size={15} weight="duotone" className="text-accent-text" />
                      {item.startDate} – {item.endDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Responsibilities */}
            <div className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                Professional Responsibilities
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {item.responsibilities.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text/88"
                  >
                    <CheckCircle
                      size={17}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-accent-text"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies Used */}
            <div className="mt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Technologies &amp; Tools Used
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-[11px] text-text/90 transition-colors hover:border-accent/50 hover:text-accent-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Associated with Company */}
            {item.highlights && item.highlights.length > 0 && (
              <div className="mt-8 border-t border-border-subtle pt-6">
                <div className="flex items-center gap-2">
                  <Code size={16} weight="duotone" className="text-accent-text" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                    Projects Associated with {item.shortCompany}
                  </h3>
                </div>

                <StaggerGroup className="mt-4 grid gap-4 lg:grid-cols-3">
                  {item.highlights.map((proj) => (
                    <StaggerItem
                      key={proj.title}
                      className="flex min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-text/25"
                    >
                      <div>
                        <h4 className="text-sm font-bold leading-snug text-text">
                          {proj.title}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {proj.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 space-y-3 border-t border-border-subtle pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {proj.technologies.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] text-text/80"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {(proj.projectSlug || proj.liveUrl) && (
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                            {proj.projectSlug && (
                              <Link
                                href={`/projects/${proj.projectSlug}`}
                                className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline"
                              >
                                <span>Case Study</span>
                                <ArrowRight size={12} weight="bold" />
                              </Link>
                            )}
                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-text/80 hover:text-accent-text"
                              >
                                <Globe size={12} weight="duotone" />
                                <span>Live</span>
                                <ArrowUpRight size={11} weight="bold" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            )}
          </SpotlightCard>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
