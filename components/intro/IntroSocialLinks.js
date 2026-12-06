"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  EnvelopeSimple,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react";
import { INTRO_EASE, INTRO_TIMINGS } from "@/components/intro/introVariants";
import StarBorder from "@/components/reactbits/StarBorder";
import { siteConfig } from "@/data/site";

/**
 * Displays verified social links configured in siteConfig without fabricating URLs.
 */
export default function IntroSocialLinks() {
  const shouldReduceMotion = useReducedMotion();

  const links = [
    siteConfig.githubUrl
      ? { label: "GitHub", href: siteConfig.githubUrl, icon: GithubLogo, external: true }
      : null,
    siteConfig.linkedinUrl
      ? { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: LinkedinLogo, external: true }
      : null,
    siteConfig.instagramUrl
      ? { label: "Instagram", href: siteConfig.instagramUrl, icon: InstagramLogo, external: true }
      : null,
    siteConfig.xUrl
      ? { label: "X", href: siteConfig.xUrl, icon: XLogo, external: true }
      : null,
    siteConfig.email
      ? { label: "Email", href: `mailto:${siteConfig.email}`, icon: EnvelopeSimple, external: false }
      : null,
  ].filter(Boolean);

  return (
    <motion.nav
      aria-label="Intro social links"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: INTRO_TIMINGS.cta + 0.08, ease: INTRO_EASE }}
      className="flex items-center justify-center gap-3 lg:flex-col"
    >
      <span className="hidden h-8 w-px bg-border-subtle lg:block" aria-hidden="true" />
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <StarBorder
            key={item.label}
            as="a"
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            radius={999}
            stars={1}
            duration={4}
            glow={0.5}
            hover="lap"
            clickPulse
            textColor="var(--muted)"
            className="h-10 w-10 p-0 transition-transform duration-200 hover:-translate-y-0.5 hover:!text-accent-text active:scale-95"
          >
            <Icon size={18} weight="duotone" />
          </StarBorder>
        );
      })}
      <span className="hidden h-8 w-px bg-border-subtle lg:block" aria-hidden="true" />
    </motion.nav>
  );
}
