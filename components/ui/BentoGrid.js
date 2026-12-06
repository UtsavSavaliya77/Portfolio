"use client";

import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

/**
 * 21st.dev-inspired BentoGrid & BentoCard built on SpotlightCard.
 */
export function BentoGrid({ children, className = "" }) {
  return (
    <div className={`grid grid-cols-1 gap-5 md:grid-cols-12 ${className}`}>
      {children}
    </div>
  );
}

export function BentoCard({
  children,
  className = "",
  delay = 0,
}) {
  return (
    <Reveal y={24} delay={delay} className={className}>
      <SpotlightCard className="h-full p-6 sm:p-7 hover:border-text/25">
        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </SpotlightCard>
    </Reveal>
  );
}
