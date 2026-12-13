"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Code,
  EnvelopeSimple,
  FolderOpen,
  GithubLogo,
  House,
  LinkedinLogo,
  User,
} from "@phosphor-icons/react";
import Dock from "@/components/ui/Dock";
import { siteConfig } from "@/data/site";

const ICONS = {
  home: House,
  about: User,
  experience: Briefcase,
  projects: FolderOpen,
  skills: Code,
  contact: EnvelopeSimple,
};

// Charcoal + neon theme for the dock (overrides the default tokens).
const THEME = {
  "--dock-panel": "rgba(21, 24, 21, 0.74)",
  "--dock-panel-edge": "rgba(198, 243, 107, 0.2)",
  "--dock-panel-highlight": "rgba(233, 240, 228, 0.06)",
  "--dock-panel-shadow":
    "0 22px 44px -20px rgba(0, 0, 0, 0.85), 0 0 44px -14px rgba(198, 243, 107, 0.28)",
  "--dock-tile": "linear-gradient(180deg, #252a25 0%, #171a17 100%)",
  "--dock-tile-edge": "rgba(198, 243, 107, 0.16)",
  "--dock-tile-highlight": "rgba(233, 240, 228, 0.1)",
  "--dock-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
  "--dock-ink": "#c6f36b",
  "--dock-label": "#191c19",
  "--dock-label-ink": "#e9f0e4",
  "--dock-dot": "#c6f36b",
  "--dock-separator": "rgba(198, 243, 107, 0.22)",
};

const glyph = (Icon) => <Icon size="1em" weight="duotone" />;

/** Floating macOS-style dock that replaces the top navigation bar. */
export default function DockNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("home");

  // Scroll-spy for the home page sections.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = siteConfig.navLinks.map((item) => item.sectionId);
    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }
      let current = ids[0] || "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActiveSection(current);
    };
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const items = useMemo(() => {
    const go = (id) => () => {
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${id}`);
      } else {
        router.push(`/#${id}`);
      }
    };
    const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");

    const nav = siteConfig.navLinks.map((link) => ({
      icon: glyph(ICONS[link.sectionId] || House),
      label: link.label,
      active: pathname === "/" ? activeSection === link.sectionId : link.sectionId === "projects" && pathname.startsWith("/projects"),
      onClick: go(link.sectionId),
    }));

    return [
      ...nav,
      { separator: true },
      { icon: glyph(GithubLogo), label: "GitHub", onClick: open(siteConfig.githubUrl) },
      { icon: glyph(LinkedinLogo), label: "LinkedIn", onClick: open(siteConfig.linkedinUrl) },
    ];
  }, [pathname, activeSection, router]);

  return (
    <nav id="dock-root" aria-label="Primary" className="pointer-events-none fixed inset-0 z-[80]">
      <Dock
        items={items}
        position="bottom"
        baseItemSize={48}
        magnification={72}
        panelHeight={64}
        distance={180}
        accentColor="#c6f36b"
        badgeColor="#c6f36b"
        className="pointer-events-auto"
        style={THEME}
      />
    </nav>
  );
}
