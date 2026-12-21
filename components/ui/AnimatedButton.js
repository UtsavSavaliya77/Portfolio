"use client";

import Link from "next/link";
import StarBorder from "@/components/reactbits/StarBorder";

/**
 * Unified interactive button backed by React Bits StarBorder.
 * Renders as <a target="_blank">, Next <Link>, or <button> with
 * orbiting star trails, lap-on-hover, and clickPulse.
 */
export default function AnimatedButton({
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary", // "primary" | "secondary" | "ghost"
  className = "",
  children,
}) {
  const variantProps =
    variant === "primary"
      ? {
          backgroundColor: "var(--accent)",
          textColor: "var(--on-accent)",
          borderColor: "var(--accent)",
          color: "#ffffff",
          trailColor: "#f4efe6",
          stars: 2,
          duration: 3.4,
          thickness: 1.5,
          glow: 0.65,
          sparkle: true,
        }
      : variant === "ghost"
      ? {
          backgroundColor: "color-mix(in srgb, var(--accent) 12%, var(--surface))",
          textColor: "var(--accent-text)",
          borderColor: "color-mix(in srgb, var(--accent) 42%, transparent)",
          color: "#ffb454",
          trailColor: "#f59e0b",
          stars: 1,
          duration: 4,
          thickness: 1,
          glow: 0.55,
          sparkle: false,
        }
      : {
          backgroundColor: "var(--surface)",
          textColor: "var(--text)",
          borderColor: "color-mix(in srgb, var(--accent) 45%, transparent)",
          color: "#ffb454",
          trailColor: "#f59e0b",
          stars: 1,
          duration: 4,
          thickness: 1,
          glow: 0.6,
          sparkle: false,
        };

  const sharedClasses =
    "group text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]";

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2.5">
      {children}
    </span>
  );

  if (href && external) {
    return (
      <StarBorder
        as="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        radius={999}
        hover="lap"
        clickPulse
        {...variantProps}
        className={`${sharedClasses}${className ? ` ${className}` : ""}`}
      >
        {content}
      </StarBorder>
    );
  }

  if (href) {
    const handleHashClick = (e) => {
      if (onClick) onClick(e);
      if (typeof window === "undefined") return;
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const hashId = href.slice(hashIndex + 1);
      const isSamePage =
        href.startsWith("#") ||
        (href.startsWith("/#") && window.location.pathname === "/");
      if (!isSamePage) return;
      const el = document.getElementById(hashId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", hashId === "home" ? "/" : `/#${hashId}`);
      }
    };

    return (
      <StarBorder
        as={Link}
        href={href}
        onClick={handleHashClick}
        radius={999}
        hover="lap"
        clickPulse
        {...variantProps}
        className={`${sharedClasses}${className ? ` ${className}` : ""}`}
      >
        {content}
      </StarBorder>
    );
  }

  return (
    <StarBorder
      as="button"
      type={type}
      disabled={disabled}
      onClick={onClick}
      radius={999}
      hover="lap"
      clickPulse
      {...variantProps}
      className={`${sharedClasses}${className ? ` ${className}` : ""}`}
    >
      {content}
    </StarBorder>
  );
}
