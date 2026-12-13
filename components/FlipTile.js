"use client";

import { useState } from "react";

/** 3D flip tile: hover, focus or tap to reveal the back face. */
export default function FlipTile({ number, title, text }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      className="group h-44 w-full text-left [perspective:900px] focus-visible:outline-none"
    >
      <span
        className={`relative block h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <span className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 [backface-visibility:hidden]">
          <span
            className="text-5xl font-bold leading-none"
            style={{ color: "transparent", WebkitTextStroke: "1px var(--accent)" }}
          >
            {number}
          </span>
          <span className="text-base font-bold leading-snug text-text">{title}</span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-center rounded-2xl border border-accent/50 bg-accent p-5 text-on-accent [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest opacity-70">
            {title}
          </span>
          <span className="mt-2 text-sm font-medium leading-relaxed">{text}</span>
        </span>
      </span>
    </button>
  );
}
