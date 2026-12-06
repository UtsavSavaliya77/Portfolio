import {
  ArrowRight,
  CodeBlock,
  Compass,
  Cpu,
  FileText,
  GitBranch,
  GraduationCap,
  Layout,
} from "@phosphor-icons/react/ssr";
import ContactDirectLinks from "@/components/ContactDirectLinks";
import ContactForm from "@/components/ContactForm";
import DeveloperProfileCard from "@/components/DeveloperProfileCard";
import EducationCards from "@/components/EducationCards";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Hero from "@/components/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import Reveal, { StaggerGroup, StaggerItem } from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Skills from "@/components/Skills";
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
  "Interactive Frontend Craft",
  "Full-Stack Web Systems",
  "Scalable Problem Solving",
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
        className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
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

            <div className="grid min-w-0 gap-5 lg:col-span-8">
              {/* Development Journey */}
              <BentoCard>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent-text">
                    <GraduationCap size={14} weight="duotone" />
                    <span>Development Journey</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-text">
                    From Coursework to Real-World Teams
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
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
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    Joining Digi Trend One Stop Branding Solution as a Software
                    Engineer Intern gave me hands-on experience shipping
                    responsive e-commerce storefronts and agency websites with
                    React.js, Next.js, Tailwind CSS, TypeScript, and Framer
                    Motion alongside an engineering team.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                  <AnimatedButton href="#projects" variant="ghost" className="px-5 py-2.5 text-xs">
                    <span>Explore My Projects</span>
                    <ArrowRight size={14} weight="bold" />
                  </AnimatedButton>
                  <AnimatedButton
                    href={siteConfig.resumePath}
                    external
                    variant="secondary"
                    className="px-5 py-2.5 text-xs"
                  >
                    <FileText size={14} weight="duotone" className="text-accent-text" />
                    <span>View Resume</span>
                  </AnimatedButton>
                </div>
              </BentoCard>

              {/* Engineering Interests */}
              <BentoCard delay={0.08}>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent-text">
                      <Cpu size={15} weight="duotone" />
                      <span>Engineering Interests</span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-text">
                      What Excites Me in Software Development
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      Building scalable web apps and fluid interfaces with
                      clean, maintainable architecture.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:max-w-xs sm:justify-end">
                    {techInterests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-accent/35 bg-bg-secondary px-3 py-1 font-mono text-[11px] text-text/90"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </BentoCard>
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
        className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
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
        className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              title="Professional & Academic Work"
              description="Filter projects by category to distinguish real-world company deliverables from Computer Science academic systems."
            />
          </Reveal>

          <ProjectsShowcase projects={projects} />
        </div>
      </section>

      {/* 05. Technical Skills & Development Approach Section */}
      <section
        id="skills"
        className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              title="Skills, Tooling & Engineering Mindset"
              description="Technologies I use across frontend interfaces, backend APIs, relational/NoSQL databases, and collaborative Git workflows."
            />
          </Reveal>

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
                          <span className="font-mono text-xs text-muted">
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
      <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeader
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
