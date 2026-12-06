"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  Phone,
} from "@phosphor-icons/react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import StarBorder from "@/components/reactbits/StarBorder";
import { siteConfig } from "@/data/site";

export default function ContactDirectLinks() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div className="space-y-4">
      {/* Email Card */}
      <SpotlightCard className="p-5 hover:border-text/25">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-accent/12 text-accent-text">
              <EnvelopeSimple size={20} weight="duotone" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-0.5 block break-all text-sm font-semibold text-text transition-colors hover:text-accent-text"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <StarBorder
            as="button"
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            radius={999}
            stars={1}
            duration={4}
            glow={0.5}
            hover="lap"
            clickPulse
            backgroundColor="var(--bg-secondary)"
            className="shrink-0 gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors hover:!text-accent-text"
          >
            {copied ? (
              <>
                <Check size={14} weight="bold" className="text-accent-text" />
                <span className="text-accent-text">Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} weight="duotone" />
                <span>Copy</span>
              </>
            )}
          </StarBorder>
        </div>
      </SpotlightCard>

      {/* Phone Card */}
      {siteConfig.phone && (
        <SpotlightCard className="p-5 hover:border-text/25">
          <a
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            className="group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-accent-text">
                <Phone size={20} weight="duotone" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Phone
                </p>
                <p className="mt-0.5 text-sm font-semibold text-text">
                  {siteConfig.phone}
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              weight="bold"
              className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
            />
          </a>
        </SpotlightCard>
      )}

      {/* LinkedIn Card */}
      <SpotlightCard className="p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-text/25">
        <a
          href={siteConfig.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-accent-text">
              <LinkedinLogo size={20} weight="duotone" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                LinkedIn
              </p>
              <p className="mt-0.5 text-sm font-semibold text-text">
                Connect on LinkedIn
              </p>
            </div>
          </div>
          <ArrowUpRight
            size={18}
            weight="bold"
            className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
          />
        </a>
      </SpotlightCard>

      {/* GitHub Card */}
      <SpotlightCard className="p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-text/25">
        <a
          href={siteConfig.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-accent-text">
              <GithubLogo size={20} weight="duotone" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                GitHub
              </p>
              <p className="mt-0.5 text-sm font-semibold text-text">
                View GitHub Profile
              </p>
            </div>
          </div>
          <ArrowUpRight
            size={18}
            weight="bold"
            className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
          />
        </a>
      </SpotlightCard>
    </div>
  );
}
