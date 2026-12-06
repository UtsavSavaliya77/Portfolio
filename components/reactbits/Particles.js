"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * React Bits-inspired interactive Particles field using lightweight 2D Canvas.
 */
export default function Particles({
  particleCount = 56,
  className = "",
  accentColor = "#C6F36B",
  baseColor = "#A9D94F",
  connectDistance = 0,
  connectOpacity = 0.18,
}) {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef(null);

  const resolvedAccent = accentColor;
  const resolvedBase = baseColor;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    const pointer = { x: -9999, y: -9999 };

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      radius: i % 5 === 0 ? 2.2 : i % 2 === 0 ? 1.55 : 1.15,
      isAccent: i % 3 === 0,
      alpha: 0.28 + Math.random() * 0.52,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!shouldReduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
        }

        p.px = p.x * width;
        p.py = p.y * height;
      }

      if (connectDistance > 0) {
        ctx.strokeStyle = resolvedBase;
        ctx.lineWidth = 0.75;
        for (let i = 0; i < particles.length; i += 1) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j += 1) {
            const b = particles[j];
            const dx = a.px - b.px;
            if (dx > connectDistance || dx < -connectDistance) continue;
            const dy = a.py - b.py;
            if (dy > connectDistance || dy < -connectDistance) continue;
            const dist = Math.hypot(dx, dy);
            if (dist < connectDistance) {
              ctx.globalAlpha = (1 - dist / connectDistance) * connectOpacity;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const px = p.px;
        const py = p.py;

        const dx = pointer.x - px;
        const dy = pointer.y - py;
        const dist = Math.hypot(dx, dy);

        if (dist < 140) {
          ctx.strokeStyle = resolvedAccent;
          ctx.globalAlpha = (1 - dist / 140) * 0.24;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = p.isAccent ? resolvedAccent : resolvedBase;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!shouldReduceMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [
    connectDistance,
    connectOpacity,
    particleCount,
    resolvedAccent,
    resolvedBase,
    shouldReduceMotion,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
