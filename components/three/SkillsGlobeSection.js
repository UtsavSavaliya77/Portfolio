"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { skillCategories } from "@/data/skills";

const SkillsGlobe = dynamic(() => import("./SkillsGlobe"), { ssr: false });
const names = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

/** Draggable 3D skill globe; mounts only when scrolled into view. */
export default function SkillsGlobeSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [everVisible, setEverVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setEverVisible(true);
      }, {
      rootMargin: "150px",
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Interactive 3D globe of skills: ${names.join(", ")}`}
      className="relative mx-auto mb-12 h-[380px] w-full max-w-xl cursor-grab active:cursor-grabbing sm:h-[440px]"
    >
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-accent/10 blur-3xl" />
      {everVisible ? <SkillsGlobe names={names} active={visible} /> : null}
      <p className="pointer-events-none absolute bottom-0 left-0 right-0 text-center font-mono text-[11px] text-muted">
        Drag to rotate · {names.length} technologies
      </p>
    </div>
  );
}
