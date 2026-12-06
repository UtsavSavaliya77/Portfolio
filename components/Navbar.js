"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, FileText, List, X } from "@phosphor-icons/react";
import StarBorder from "@/components/reactbits/StarBorder";
import { siteConfig } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openForPath, setOpenForPath] = useState(null);
  const mobileOpen = openForPath === pathname;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      if (mobileOpen) return;

      const y = window.scrollY;
      setScrolled(y > 18);

      if (pathname !== "/") return;

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      const ids = siteConfig.navLinks.map((item) => item.sectionId);
      let current = ids[0] || "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const rafId = requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [mobileOpen, pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    const openedPathname = pathname;
    const body = document.body;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenForPath(null);
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.removeEventListener("keydown", handleKeyDown);
      if (window.location.pathname === openedPathname) {
        window.scrollTo({ top: scrollY, behavior: "instant" });
      }
    };
  }, [mobileOpen, pathname]);

  const handleSectionClick = useCallback(
    (e, sectionId) => {
      const wasMobileOpen = mobileOpen;
      setOpenForPath(null);
      if (pathname !== "/") return;

      const target = document.getElementById(sectionId);
      if (!target) return;

      e.preventDefault();
      setActiveSection(sectionId);

      const performScroll = () => {
        if (sectionId === "home") {
          window.scrollTo({
            top: 0,
            behavior: shouldReduceMotion ? "auto" : "smooth",
          });
          window.history.replaceState(null, "", "/");
        } else {
          target.scrollIntoView({
            behavior: shouldReduceMotion ? "auto" : "smooth",
            block: "start",
          });
          window.history.replaceState(null, "", `/#${sectionId}`);
        }
      };

      if (wasMobileOpen) {
        setTimeout(performScroll, 60);
      } else {
        performScroll();
      }
    },
    [mobileOpen, pathname, shouldReduceMotion]
  );

  const isActive = (item) => {
    if (pathname === "/") {
      return activeSection === item.sectionId;
    }
    if (pathname.startsWith("/projects/")) {
      return item.sectionId === "projects";
    }
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-border-subtle bg-bg"
          : "border-b border-transparent bg-bg"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Personal Logo */}
        <Link
          href="/#home"
          onClick={(e) => handleSectionClick(e, "home")}
          className="group inline-flex items-center text-2xl font-bold tracking-tight text-text transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="transition-colors duration-200 group-hover:text-accent-text">
            {siteConfig.brandMark}
          </span>
          <span className="text-accent transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </Link>

        {/* Desktop Section Links */}
        <div className="hidden items-center gap-1 rounded-full border border-border-subtle bg-bg-secondary/90 p-1 lg:flex">
          {siteConfig.navLinks.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.sectionId)}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:px-4 ${
                  active
                    ? "text-on-accent"
                    : "text-muted hover:text-accent-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className={`relative z-10 ${active ? "" : "link-underline"}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions: Resume CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <StarBorder
            as="a"
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            radius={999}
            stars={1}
            duration={3.8}
            glow={0.55}
            hover="lap"
            clickPulse
            className="group px-4 py-2 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <span className="relative z-10 inline-flex items-center gap-2">
              <FileText size={16} weight="duotone" className="text-accent-text" />
              <span>Resume</span>
              <ArrowUpRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </StarBorder>
        </div>

        {/* Mobile & Tablet Actions: Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <StarBorder
            as="button"
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            radius={999}
            stars={1}
            duration={3.8}
            glow={0.55}
            hover="lap"
            clickPulse
            className="h-10 w-10 p-0"
          >
            {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </StarBorder>
        </div>
      </nav>

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "left" }}
        className="h-[2px] w-full bg-gradient-to-r from-accent via-accent-secondary to-accent/40"
      />

      {/* Full-Screen Mobile Navigation Drawer (Portaled to body) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-navigation-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile Navigation"
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { x: "100%", opacity: 1 }
                }
                animate={shouldReduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { x: "100%", opacity: 1 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[90] flex h-[100dvh] w-full flex-col overflow-x-hidden bg-bg lg:hidden"
              >
                {/* Drawer Header */}
                <div className="flex h-18 shrink-0 items-center justify-between border-b border-border-subtle px-5 sm:px-8">
                  <Link
                    href="/#home"
                    onClick={(e) => handleSectionClick(e, "home")}
                    className="inline-flex items-center text-2xl font-bold tracking-tight text-text"
                  >
                    <span>{siteConfig.brandMark}</span>
                    <span className="text-accent">.</span>
                  </Link>

                  <StarBorder
                    as="button"
                    type="button"
                    onClick={() => setOpenForPath(null)}
                    aria-label="Close navigation menu"
                    radius={999}
                    stars={1}
                    duration={3.8}
                    glow={0.55}
                    hover="lap"
                    clickPulse
                    className="h-10 w-10 p-0"
                  >
                    <X size={20} weight="bold" />
                  </StarBorder>
                </div>

                {/* Drawer Body */}
                <div className="flex flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto px-5 py-6 sm:px-8">
                  <div className="flex flex-col gap-2.5">
                    {siteConfig.navLinks.map((item, idx) => {
                      const active = isActive(item);
                      return (
                        <motion.div
                          key={item.href}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, x: 16 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + idx * 0.035, duration: 0.24 }}
                        >
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={(e) => handleSectionClick(e, item.sectionId)}
                            className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-base font-medium transition-colors ${
                              active
                                ? "border-accent/50 bg-accent/15 text-accent-text"
                                : "border-border-subtle bg-surface text-text hover:border-accent/40"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight size={16} weight="bold" />
                          </Link>
                        </motion.div>
                      );
                    })}

                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.24, duration: 0.24 }}
                      className="pt-2"
                    >
                      <StarBorder
                        as="a"
                        href={siteConfig.resumePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenForPath(null)}
                        radius={999}
                        stars={2}
                        duration={3.4}
                        thickness={1.5}
                        glow={0.65}
                        sparkle
                        hover="lap"
                        clickPulse
                        backgroundColor="var(--accent)"
                        textColor="var(--on-accent)"
                        borderColor="var(--accent)"
                        color="#ffffff"
                        trailColor="var(--accent-secondary)"
                        className="flex w-full px-5 py-3.5 text-sm font-semibold active:scale-[0.98]"
                      >
                        <FileText size={18} weight="bold" />
                        <span>View Resume (PDF)</span>
                        <ArrowUpRight size={16} weight="bold" />
                      </StarBorder>
                    </motion.div>
                  </div>

                  {/* Drawer Footer */}
                  <div className="mt-8 border-t border-border-subtle pt-5">
                    <div className="inline-flex items-center gap-2 text-xs text-muted">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span>{siteConfig.availabilityText}</span>
                    </div>
                    <p className="mt-1.5 break-all font-mono text-xs text-text/80">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
