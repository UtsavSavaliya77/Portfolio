"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import StarBorder from "@/components/reactbits/StarBorder";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFooterNavClick = (e, sectionId) => {
    if (typeof window === "undefined" || window.location.pathname !== "/") return;
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <Reveal y={22} rootMargin="0px 0px 0px 0px">
          <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center text-2xl font-bold tracking-tight text-text"
            >
              {siteConfig.brandMark}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Full Stack Developer building modern, responsive, and scalable web
              applications across React, Next.js, Node.js, Django, and relational
              databases.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs text-text/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{siteConfig.availabilityText}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleFooterNavClick(e, link.sectionId)}
                    className="link-underline text-text/85 transition-colors hover:text-accent-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex items-center gap-2.5 text-text/85 transition-colors hover:text-accent-text"
                >
                  <EnvelopeSimple size={17} weight="duotone" className="text-accent-text" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-text/85 transition-colors hover:text-accent-text"
                >
                  <LinkedinLogo size={17} weight="duotone" className="text-accent-text" />
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-text/85 transition-colors hover:text-accent-text"
                >
                  <GithubLogo size={17} weight="duotone" className="text-accent-text" />
                  <span>GitHub</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
        </Reveal>

        {/* Bottom Legal Row */}
        <Reveal y={16} delay={0.08} rootMargin="0px 0px 0px 0px">
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-7 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {siteConfig.name}. Crafted with Next.js, Tailwind CSS &amp;
            Framer Motion.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <StarBorder
              as="button"
              type="button"
              onClick={scrollToTop}
              radius={999}
              stars={1}
              duration={4}
              glow={0.55}
              hover="lap"
              clickPulse
              className="px-3.5 py-1.5 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>Back to top</span>
              <ArrowUp size={13} weight="bold" />
            </StarBorder>
          </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
