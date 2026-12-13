import {
  ArrowRight,
  CodeBlock,
  Compass,
  Cpu,
  GitBranch,
  GraduationCap,
  Layout,
} from "@phosphor-icons/react/ssr";
import ContactDirectLinks from "@/components/ContactDirectLinks";
import ContactForm from "@/components/ContactForm";
import DeveloperProfileCard from "@/components/DeveloperProfileCard";
import FlipTile from "@/components/FlipTile";
import EducationCards from "@/components/EducationCards";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Hero from "@/components/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import Reveal, { StaggerGroup, StaggerItem } from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Skills from "@/components/Skills";
import SkillsGlobeSection from "@/components/three/SkillsGlobeSection";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { BentoCard } from "@/components/ui/BentoGrid";
import { educationEntries } from "@/data/education";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.intro,
  alternates: {
    canonical: "/",
  },
};

const techInterests = [
  {
    title: "Interactive Frontend Craft",
    text: "Fluid, accessible interfaces built with React, Next.js and Tailwind CSS.",
  },
  {
    title: "Full-Stack Web Systems",
    text: "Django, Node.js and Express.js APIs backed by PostgreSQL or MongoDB.",
  },
  {
    title: "Scalable Problem Solving",
    text: "Clean, maintainable architecture that keeps growing with the product.",
  },
];

const approachPillars = [
  {
    number: "01",
    title: "Structured System Design",
    description:
      "Start with clear user flows, well-defined data models, and clean API contracts before writing UI components.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Responsive Component Craft",
    description:
      "Build modular React and Next.js interfaces with Tailwind CSS that stay crisp, accessible, and fast across devices.",
    icon: Layout,
  },
  {
    number: "03",
    title: "Reliable Backend Integration",
    description:
      "Connect interfaces to structured Django, Node.js, and Express.js services backed by PostgreSQL or MongoDB.",
    icon: CodeBlock,
  },
  {
    number: "04",
    title: "Maintainable Delivery",
    description:
      "Keep codebases readable and version-controlled with Git and GitHub so teams can iterate confidently.",
    icon: GitBranch,
  },
];

export default function HomePage() {
  const currentEducation = educationEntries[0];

  return (
    <>
      {/* 01. Home / Hero Section */}
      <Hero />

      {/* 02. About & Education Section */}
      <section
        id="about"
        className="border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              index="01"
              eyebrow="About"
              title="About Me & Academic Background"
              description="Computer Science Engineering foundation paired with hands-on software engineering internship experience."
              actionHref="#experience"
              actionLabel="View Work Experience"
            />
          </Reveal>

          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:items-stretch">
            {/* Interactive 3D Profile Card */}
            <Reveal className="flex min-w-0 items-center justify-center lg:col-span-4 lg:justify-start">
              <DeveloperProfileCard />
            </Reveal>

            <div className="grid min-w-0 gap-6 lg:col-span-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 p-7 sm:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
                  />
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-text">
                      <GraduationCap size={15} weight="duotone" />
                      <span>Development Journey</span>
                    </div>

                    <h3 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-text sm:text-4xl">
                      From <span className="text-gradient">coursework</span> to
                      real-world teams
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-muted">
                      I&apos;m <strong className="text-text">Utsav Savaliya</strong>,
                      pursuing{" "}
                      <span className="text-text">{currentEducation.degree}</span>{" "}
                      at{" "}
                      <span className="text-text">
                        {currentEducation.institution}
                      </span>{" "}
                      ({currentEducation.duration}). During my studies, I built
                      full-stack academic systems with React.js, Python, and
                      Django—tackling registration, attendance, timetables, and
                      alert monitoring.
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      Joining Digi Trend One Stop Branding Solution as a Software
                      Engineer Intern gave me hands-on experience shipping
                      responsive e-commerce storefronts and agency websites with
                      React.js, Next.js, Tailwind CSS, TypeScript, and Framer
                      Motion alongside an engineering team.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <AnimatedButton href="#projects" variant="primary" className="px-5 py-2.5 text-xs">
                        <span>Explore My Projects</span>
                        <ArrowRight size={14} weight="bold" />
                      </AnimatedButton>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div>
                <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-text">
                  <Cpu size={15} weight="duotone" />
                  Engineering Interests · hover to flip
                </p>
                <StaggerGroup className="grid gap-4 sm:grid-cols-3">
                  {techInterests.map((interest, i) => (
                    <StaggerItem key={interest.title}>
                      <FlipTile
                        number={`0${i + 1}`}
                        title={interest.title}
                        text={interest.text}
                      />
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>
          </div>

          {/* Education & Certifications Cards */}
          <div className="mt-14 sm:mt-16">
            <Reveal>
              <div className="mb-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
                  Education &amp; Credentials
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
                  Academic Background &amp; Certifications
                </h3>
              </div>
            </Reveal>

            <EducationCards />
          </div>
        </div>
      </section>

      {/* 03. Work Experience Section */}
      <section
        id="experience"
        className="border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Experience"
              title="Real-World Company Experience"
              description="My software engineering internship, daily engineering responsibilities, technologies used, and client deliveries."
              actionHref="#projects"
              actionLabel="See Company Projects"
            />
          </Reveal>

          <ExperienceTimeline />
        </div>
      </section>

      {/* 04. Categorized Projects Section */}
      <section
        id="projects"
        className="border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="Work"
              title="Professional, Academic & Personal Work"
              description="Filter projects by category to separate real-world company deliverables, academic systems, and personal builds."
            />
          </Reveal>

          <ProjectsShowcase projects={projects} />
        </div>
      </section>

      {/* 05. Technical Skills & Development Approach Section */}
      <section
        id="skills"
        className="border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              index="04"
              eyebrow="Toolbox"
              title="Skills, Tooling & Engineering Mindset"
              description="Technologies I use across frontend interfaces, backend APIs, relational/NoSQL databases, and collaborative Git workflows."
            />
          </Reveal>

          <SkillsGlobeSection />

          <Skills />

          <div className="mt-14 sm:mt-16">
            <Reveal>
              <div className="mb-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
                  Development Approach
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
                  How I Build Reliable Software
                </h3>
              </div>
            </Reveal>

            <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {approachPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem key={pillar.number}>
                    <SpotlightCard className="group flex h-full flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-text/25">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent-text">
                            <Icon size={20} weight="duotone" />
                          </span>
                          <span
                            className="text-4xl font-bold leading-none"
                            style={{
                              color: "transparent",
                              WebkitTextStroke: "1px color-mix(in srgb, var(--accent) 55%, transparent)",
                            }}
                          >
                            {pillar.number}
                          </span>
                        </div>
                        <h4 className="mt-5 text-lg font-bold text-text">
                          {pillar.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 06. Contact Section */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              index="05"
              eyebrow="Contact"
              title="Let's Build Something Meaningful"
              description="Looking for a dedicated Full Stack Developer? Send a message below or connect directly through email, LinkedIn, or GitHub."
            />
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <Reveal className="min-w-0 lg:col-span-7">
              <ContactForm />
            </Reveal>

            {/* Direct Contact Channels */}
            <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
              <ContactDirectLinks />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
