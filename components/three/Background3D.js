"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useSyncExternalStore } from "react";

const BackgroundScene = dynamic(() => import("./BackgroundScene"), { ssr: false });

/** Fixed scroll-driven 3D tunnel backdrop. Fades in as you leave the hero; skipped for reduced motion. */
export default function Background3D() {
  const box = useRef(null);
  const on = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (!on) return;
    const update = () => {
      if (!box.current) return;
      const t = Math.min(1, Math.max(0, (window.scrollY - window.innerHeight * 0.25) / (window.innerHeight * 0.6)));
      box.current.style.opacity = String(t * 0.45);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [on]);

  if (!on) return null;
  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" style={{ opacity: 0 }}>
      <BackgroundScene />
    </div>
  );
}
