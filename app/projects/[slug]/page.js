import { Suspense } from "react";
import Image from "next/image";
import ProjectVisual from "@/components/ProjectVisual";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  GithubLogo,
  Globe,
  Lightbulb,
  Stack,
  Target,
  UserCheck,
} from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";
import BlurText from "@/components/reactbits/BlurText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { getProjectBySlug, projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${project.subtitle}`,
      description: project.shortDescription,
      ...(project.image
        ? { images: [{ url: project.image, alt: project.imageAlt }] }
        : {}),
    },
  };
}

function ProjectSkeleton() {
  return (
    <article className="pb-20 sm:pb-24" aria-busy="true" aria-label="Loading project">
      <section className="border-b border-border-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-6xl animate-pulse px-5 sm:px-8">
          <div className="h-3 w-32 rounded-full bg-surface" />
          <div className="mt-8 h-12 w-2/3 rounded-xl bg-surface" />
          <div className="mt-4 h-5 w-1/3 rounded-full bg-surface" />
          <div className="mt-8 h-24 rounded-2xl bg-surface" />
        </div>
      </section>
      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        <div className="aspect-[1900/970] w-full animate-pulse rounded-2xl bg-surface" />
      </div>
    </article>
  );
}

export default function ProjectDetailPage({ params }) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pb-20 sm:pb-24">
      {/* Header Section */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg py-14 sm:py-20">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <Link
              href="/#projects"
              className="link-underline group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted transition-colors hover:text-accent-text"
            >
              <ArrowLeft
                size={15}
                weight="bold"
                className="transition-transform group-hover:-translate-x-1"
              />
              <span>Back to Projects</span>
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-text/90">
                {project.contextLabel}
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
                  <BlurText text={project.name} delay={45} immediate />
                </h1>
                <p className="mt-2 text-lg font-medium text-accent-text sm:text-xl">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {project.shortDescription}
                </p>
              </div>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                  {project.liveUrl && (
                    <AnimatedButton href={project.liveUrl} external variant="primary">
                      <Globe size={18} weight="bold" />
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} weight="bold" />
                    </AnimatedButton>
                  )}

                  {project.githubUrl && (
                    <AnimatedButton href={project.githubUrl} external variant="secondary">
                      <GithubLogo size={18} weight="duotone" />
                      <span>GitHub</span>
                      <ArrowUpRight size={15} weight="bold" />
                    </AnimatedButton>
                  )}
                </div>
              )}
            </div>

            {/* Case Study Metadata Strip */}
            <SpotlightCard className="mt-10 p-5">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    My Role
                  </p>
                  <p className="mt-1 text-sm font-semibold text-accent-text">
                    {project.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Category
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text">
                    {project.category} ({project.contextLabel})
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Primary Stack
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Deployment
                  </p>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-accent-text hover:underline"
                    >
                      <span>Live Website</span>
                      <ArrowUpRight size={13} weight="bold" />
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-text/85">
                      {project.category} Project
                    </p>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Primary Preview Screenshot */}
      <section className="pt-12 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SpotlightCard className="overflow-hidden border-border-subtle">
              <div
                className={`relative w-full bg-bg-secondary ${
                  "aspect-[1900/970]"
                }`}
              >
                {!project.image ? (
                  <ProjectVisual visual={project.visual} name={project.name} />
                ) : (
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1152px"
                  className="object-contain"
                />
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Project Overview + Problem & Solution */}
      <section className="pt-14 sm:pt-18">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Overview */}
            <Reveal className="lg:col-span-5">
              <SpotlightCard className="h-full p-6 sm:p-7">
                <h2 className="text-2xl font-bold text-text">
                  Project Overview
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {project.overview}
                </p>
              </SpotlightCard>
            </Reveal>

            {/* Problem & Solution */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <Reveal delay={0.08}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-accent-text">
                      <Target size={18} weight="duotone" />
                    </span>
                    <h2 className="text-lg font-bold text-text">
                      The Problem
                    </h2>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </SpotlightCard>
              </Reveal>

              <Reveal delay={0.14}>
                <SpotlightCard className="h-full border-accent/35 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent-text">
                      <Lightbulb size={18} weight="duotone" />
                    </span>
                    <h2 className="text-lg font-bold text-text">
                      The Solution
                    </h2>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </SpotlightCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Contribution */}
      <section className="pt-12 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-text">
                  Key Features
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-text/90"
                    >
                      <CheckCircle
                        size={18}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-accent-text"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.08}>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <UserCheck size={20} weight="duotone" className="text-accent-text" />
                  <h2 className="text-2xl font-bold text-text">
                    My Contribution ({project.role})
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="pt-12 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Stack size={20} weight="duotone" className="text-accent-text" />
                <h2 className="text-2xl font-bold text-text">
                  Technology Stack
                </h2>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-border-subtle bg-bg-secondary p-4 transition-colors hover:border-text/25"
                  >
                    <p className="text-sm font-bold text-text">
                      {tech.name}
                    </p>
                    <p className="mt-1 text-xs text-muted">{tech.role}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* Screenshots & Visual Showcase */}
      {project.image && (
      <section className="pt-12 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold text-text">
              Interface &amp; System Previews
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {project.gallery?.length > 0 ? (
                project.gallery.map((item) => (
                  <SpotlightCard key={item.src} className="overflow-hidden">
                    <div className="relative aspect-[1900/970] w-full bg-bg-secondary">
                      <Image
                        src={item.src}
                        alt={item.alt || project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain"
                      />
                    </div>
                    <p className="border-t border-border-subtle px-4 py-3 font-mono text-xs text-muted">
                      {item.caption}
                    </p>
                  </SpotlightCard>
                ))
              ) : (
                <>
                  <SpotlightCard className="overflow-hidden">
                    <div className="relative aspect-[1900/970] w-full bg-bg-secondary">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain"
                      />
                    </div>
                    <p className="border-t border-border-subtle px-4 py-3 font-mono text-xs text-muted">
                      Primary Interface View
                    </p>
                  </SpotlightCard>

                  <SpotlightCard className="overflow-hidden">
                    <div className="relative aspect-[1900/970] w-full bg-bg-secondary">
                      <Image
                        src={project.secondaryImage}
                        alt={project.secondaryImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain"
                      />
                    </div>
                    <p className="border-t border-border-subtle px-4 py-3 font-mono text-xs text-muted">
                      Workflow &amp; Architecture View
                    </p>
                  </SpotlightCard>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>
      )}
    </article>
  );
}
