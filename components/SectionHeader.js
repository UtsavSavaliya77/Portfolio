import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/** Section header with a large outlined 3D index number and an eyebrow rule. */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}) {
  return (
    <div className="relative mb-12 flex flex-col justify-between gap-5 sm:mb-14 md:flex-row md:items-end">
      {index && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-0 hidden select-none text-[9rem] font-bold leading-none md:block lg:text-[12rem]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px color-mix(in srgb, var(--accent) 38%, transparent)",
            transform: "perspective(700px) rotateY(-24deg) rotateX(8deg)",
            transformOrigin: "right center",
            opacity: 0.5,
          }}
        >
          {index}
        </span>
      )}

      <div className="relative max-w-2xl">
        {eyebrow && (
          <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent-text">
            <span className="h-px w-10 bg-accent" />
            {eyebrow}
          </p>
        )}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-accent to-transparent" />
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="link-underline group relative inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-text transition-colors hover:text-accent-text md:self-auto"
        >
          <span>{actionLabel}</span>
          <ArrowRight
            size={16}
            weight="bold"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
