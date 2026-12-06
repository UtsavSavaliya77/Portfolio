import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-text">
            {eyebrow}
          </p>
        )}
        <h2
          className={`${
            eyebrow ? "mt-2.5 " : ""
          }text-3xl font-bold tracking-tight text-text sm:text-4xl`}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="link-underline group inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-text transition-colors hover:text-accent-text md:self-auto"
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
