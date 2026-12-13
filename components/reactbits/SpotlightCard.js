"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * React Bits + 21st.dev SpotlightCard component.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(233, 240, 228, 0.035)",
  borderGlowColor = "rgba(233, 240, 228, 0.2)",
  ...rest
}) {
  const { style: _style, ...restProps } = rest;
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const resolvedSpotlight = spotlightColor;
  const resolvedBorderGlow = borderGlowColor;

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setTilt({ x: -py * 8, y: px * 10 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !shouldReduceMotion && setOpacity(1)}
      onMouseLeave={() => {
        setOpacity(0);
        setTilt({ x: 0, y: 0 });
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${opacity ? 8 : 0}px)`,
        transition: opacity ? "transform 0.12s ease-out" : "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
        boxShadow: opacity ? "0 24px 50px -24px rgba(198, 243, 107,0.35)" : "none",
        ...rest.style,
      }}
      className={`relative overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-colors duration-300 ${className}`}
      {...restProps}
    >
      {/* Pointer-following radial surface spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, ${resolvedSpotlight}, transparent 60%)`,
        }}
      />

      {/* Pointer-following glowing border ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity,
          padding: "1px",
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${resolvedBorderGlow}, transparent 65%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
