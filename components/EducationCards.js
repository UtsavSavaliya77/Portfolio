"use client";

import {
  ArrowUpRight,
  CalendarBlank,
  Certificate,
  GraduationCap,
  Medal,
} from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { certificates, educationEntries } from "@/data/education";

export default function EducationCards() {
  return (
    <div className="space-y-8">
      {/* Education Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {educationEntries.map((edu, idx) => (
          <Reveal
            key={edu.id}
            y={24}
            delay={idx * 0.08}
            className="h-full"
          >
            <SpotlightCard
              className={`group flex h-full flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-text/25 sm:p-7 ${
                edu.isCurrent ? "border-accent/45" : ""
              }`}
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent-text">
                      <GraduationCap size={22} weight="duotone" />
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                          edu.isCurrent
                            ? "border border-accent/45 bg-accent/12 text-accent-text"
                            : "border border-border-subtle bg-bg-secondary text-muted"
                        }`}
                      >
                        {edu.status}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-[11px] text-text/85">
                        <CalendarBlank size={12} weight="duotone" className="text-accent-text" />
                        {edu.duration}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-text sm:text-2xl">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-text/90">
                    {edu.degree}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-muted">
                    {edu.details}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs">
                  <span className="font-mono text-muted">
                    {edu.specialization}
                  </span>
                  {edu.score && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold text-accent-text">
                      <Medal size={14} weight="duotone" />
                      Score: {edu.score}
                    </span>
                  )}
                </div>
              </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Certificates Sub-section */}
      <Reveal y={22}>
        <SpotlightCard className="p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 border-b border-border-subtle pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Certificate size={20} weight="duotone" className="text-accent-text" />
              <h3 className="text-base font-bold text-text">
                Certifications &amp; Coursework
              </h3>
            </div>
            <span className="font-mono text-xs text-muted">
              {certificates.length} verified certificates
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-secondary p-3.5 transition-colors hover:border-text/25"
              >
                <p className="text-sm font-semibold text-text">
                  {cert.title}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[11px] text-accent-text">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ""}
                  </p>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-[11px] text-muted transition-colors hover:text-accent-text"
                    >
                      <span>Verify</span>
                      <ArrowUpRight size={11} weight="bold" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
