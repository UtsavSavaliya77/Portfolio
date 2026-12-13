"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const ParticleScene = dynamic(() => import("./ParticleScene"), { ssr: false });

const SHAPE_COUNT = 8; // Sphere, Torus, Cube, Knot, Galaxy, Helix, Heart, Wave
const AUTO_MS = 4800;

/** Hero centrepiece: a particle sculpture you can push, spin and morph. */
export default function HeroParticles() {
  const boxRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [everVisible, setEverVisible] = useState(false);
  const [shape, setShape] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const webgl = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    },
    () => false
  );

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setEverVisible(true);
      },
      { rootMargin: "100px" }
    );
    if (boxRef.current) io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  // Auto-advance; any manual change restarts the timer so visitors get time to look.
  useEffect(() => {
    if (!visible) return;
    const id = setTimeout(() => {
      setShape((s) => (s + 1) % SHAPE_COUNT);
      setBurstKey((k) => k + 1);
    }, AUTO_MS);
    return () => clearTimeout(id);
  }, [visible, burstKey]);

  const next = useCallback(() => {
    setShape((s) => (s + 1) % SHAPE_COUNT);
    setBurstKey((k) => k + 1);
  }, []);

  return (
    <div className="w-full">
      <div
        ref={boxRef}
        role="img"
        aria-label="Interactive 3D particle sculpture. It changes shape automatically; click to morph into the next shape, drag to spin."
        className="relative mx-auto aspect-square w-full max-w-[560px] cursor-pointer touch-pan-y lg:ml-auto"
      >
        <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-accent/10 blur-3xl" />
        {everVisible && webgl ? (
          <ParticleScene shape={shape} onNext={next} running={visible} />
        ) : null}
      </div>
    </div>
  );
}
