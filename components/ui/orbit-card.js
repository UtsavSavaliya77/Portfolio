/* eslint-disable @next/next/no-img-element */
"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "framer-motion";
import "./orbit-card-utils/orbit-card.css";

/**
 * Orbit Card
 * A compact interactive card displaying an icon/image, title, and role description.
 * On hover/focus, seven dots in the card's orbit color travel around its rounded
 * border via CSS offset-path while the border warms toward that color.
 * Adapted for Dual Theme (Dark & Light) and seamless marquee dragging.
 */

const DOTS = [
  { duration: 4.2, delay: 0, size: 5 },
  { duration: 3.55, delay: -0.9, size: 4 },
  { duration: 4.85, delay: -1.8, size: 6 },
  { duration: 3.9, delay: -2.6, size: 4.5 },
  { duration: 5.1, delay: -3.4, size: 5.5 },
  { duration: 3.7, delay: -1.35, size: 4 },
  { duration: 4.45, delay: -2.15, size: 5 },
];

export function OrbitCard({
  person,
  decorative,
  trailing,
}) {
  return (
    <article
      tabIndex={decorative ? undefined : 0}
      aria-hidden={decorative || undefined}
      className="orbit-card group relative flex h-[5.75rem] w-[18.75rem] shrink-0 items-center gap-3.5 rounded-[12px] border border-border-subtle bg-surface px-4 py-3.5 outline-none"
      style={{ "--orbit-color": person.color }}
    >
      {DOTS.map((dot, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="orbit-card__dot"
          style={{
            width: dot.size,
            height: dot.size,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}

      {person.image && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary p-2 transition-transform duration-300 group-hover:scale-105">
          <img
            src={person.image}
            alt={decorative ? "" : person.name}
            loading="eager"
            draggable={false}
            className="h-full w-full object-contain select-none"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[0.95rem] font-semibold tracking-[-0.015em] text-text">
          <span className="min-w-0 truncate">{person.name}</span>
          {trailing}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted">
          {person.role}
        </p>
      </div>
    </article>
  );
}

/* ——— Marquee ——— */

const SPEED_DESKTOP = 30; // px / s
const SPEED_MOBILE = 22;
const STEP_MS = 480;
const SWIPE_ARM_PX = 10;

const wrapModulo = (value, loop) =>
  loop < 8 ? 0 : ((value % loop) + loop) % loop;
const easeStep = (t) => 1 - (1 - t) ** 3;

function PersonSet({ people, hidden }) {
  return (
    <ul
      className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
      aria-hidden={hidden || undefined}
    >
      {people.map((p, i) => (
        <li key={`${hidden ? "dup" : "live"}-${p.id}-${i}`}>
          <OrbitCard person={p} decorative={hidden} />
        </li>
      ))}
    </ul>
  );
}

export function OrbitMarquee({
  people,
  label = "Technology Stack",
}) {
  const reduced = useReducedMotion();
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const offset = useRef(0);
  const loopWidth = useRef(0);
  const stride = useRef(320);
  const speed = useRef(SPEED_DESKTOP);
  const hoverPause = useRef(false);
  const visible = useRef(true);
  const lastTs = useRef(0);
  const stepAnim = useRef(null);
  const pointer = useRef(null);
  const skipClick = useRef(false);
  const [repeats, setRepeats] = useState(1);

  const apply = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
    }
  }, []);

  const step = useCallback(
    (direction) => {
      const loop = loopWidth.current;
      if (loop < 8 || stride.current < 8) return;
      let from = wrapModulo(offset.current, loop);
      let to = from + direction * stride.current;
      if (to < 0) {
        from += loop;
        to += loop;
      }
      offset.current = from;
      apply();
      stepAnim.current = { from, to, start: performance.now() };
    },
    [apply]
  );

  useLayoutEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    const firstSet = wrap?.querySelector("[data-marquee-set]");
    if (!wrap || !firstSet) return;

    const measure = () => {
      const item = firstSet.querySelector("li");
      const next = item?.nextElementSibling;
      if (item && next) {
        stride.current =
          next.getBoundingClientRect().left - item.getBoundingClientRect().left;
      }
      const oneSet = firstSet.scrollWidth / Math.max(repeats, 1);
      const viewWidth = wrap.getBoundingClientRect().width;
      if (oneSet < 8) return;
      const copies = Math.max(1, Math.ceil(viewWidth / oneSet));
      speed.current = window.innerWidth < 640 ? SPEED_MOBILE : SPEED_DESKTOP;
      if (copies !== repeats) {
        requestAnimationFrame(() => setRepeats(copies));
        return;
      }
      loopWidth.current = firstSet.scrollWidth;
      offset.current = wrapModulo(offset.current, loopWidth.current);
      apply();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(firstSet);
    return () => ro.disconnect();
  }, [apply, reduced, repeats]);

  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      }
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    let frame = 0;
    const tick = (now) => {
      const anim = stepAnim.current;
      if (anim) {
        const t = Math.min(1, (now - anim.start) / STEP_MS);
        offset.current = anim.from + (anim.to - anim.from) * easeStep(t);
        apply();
        if (t >= 1) {
          offset.current = wrapModulo(anim.to, loopWidth.current);
          apply();
          stepAnim.current = null;
          lastTs.current = now;
        }
      } else if (!hoverPause.current && visible.current) {
        if (lastTs.current) {
          const dt = Math.min(32, now - lastTs.current) / 1000;
          offset.current = wrapModulo(
            offset.current + speed.current * dt,
            loopWidth.current
          );
          apply();
        }
        lastTs.current = now;
      } else {
        lastTs.current = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [apply, reduced]);

  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest("a, button")) return;
    pointer.current = { id: e.pointerId, x: e.clientX, dragging: false };
  };

  const onPointerMove = (e) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.dragging && Math.abs(e.clientX - p.x) > SWIPE_ARM_PX) {
      p.dragging = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const onPointerUp = (e) => {
    const p = pointer.current;
    pointer.current = null;
    if (!p || p.id !== e.pointerId || !p.dragging) return;
    skipClick.current = true;
    const dx = e.clientX - p.x;
    const threshold = stride.current * 0.45;
    if (dx <= -threshold) step(1);
    else if (dx >= threshold) step(-1);
  };

  if (reduced) {
    return (
      <ul
        aria-label={label}
        className="mx-auto grid max-w-6xl gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4"
      >
        {people.map((p) => (
          <li key={p.id}>
            <OrbitCard person={p} />
          </li>
        ))}
      </ul>
    );
  }

  const extra = Math.max(repeats - 1, 0);
  return (
    <div
      role="region"
      aria-label={label}
      className="relative"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div
        ref={wrapRef}
        className="overflow-hidden py-2 [touch-action:pan-y]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointer.current = null;
        }}
        onClickCapture={(e) => {
          if (!skipClick.current) return;
          e.preventDefault();
          e.stopPropagation();
          skipClick.current = false;
        }}
        onMouseOver={(e) => {
          if (e.target.closest(".orbit-card")) hoverPause.current = true;
        }}
        onMouseOut={(e) => {
          const next = e.relatedTarget;
          if (!next || !e.currentTarget.contains(next) || !next.closest(".orbit-card")) {
            hoverPause.current = false;
          }
        }}
        onFocus={() => {
          hoverPause.current = true;
        }}
        onBlur={() => {
          hoverPause.current = false;
        }}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform"
        >
          <div data-marquee-set="" className="flex items-center">
            <PersonSet people={people} />
            {Array.from({ length: extra }, (_, i) => (
              <PersonSet key={`pad-${i}`} people={people} hidden />
            ))}
          </div>
          <div className="flex items-center" aria-hidden="true">
            {Array.from({ length: repeats }, (_, i) => (
              <PersonSet key={`loop-${i}`} people={people} hidden />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrbitCard;
