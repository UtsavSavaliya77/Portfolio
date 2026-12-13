"use client";

import { motion, useReducedMotion } from "framer-motion";

const bar = "rounded-full bg-white/15";

function Kanban({ hue }) {
  return (
    <div className="grid h-full grid-cols-3 gap-2 p-3">
      {[3, 2, 1].map((n, c) => (
        <div key={c} className="rounded-lg bg-white/[0.06] p-2">
          <div className={`${bar} mb-2 h-1.5 w-1/2`} />
          {Array.from({ length: n }).map((_, i) => (
            <div key={i} className="mb-1.5 rounded-md border border-white/10 bg-white/[0.07] p-1.5">
              <div className={`${bar} h-1 w-4/5`} />
              <div className="mt-1.5 h-1 w-1/3 rounded-full" style={{ background: hue }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Dashboard({ hue }) {
  const h = [40, 65, 50, 80, 60, 95, 75];
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md bg-white/[0.07] p-2">
            <div className={`${bar} h-1 w-1/2`} />
            <div className="mt-1.5 h-2 w-2/3 rounded" style={{ background: hue, opacity: 0.9 - i * 0.2 }} />
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white/[0.06] p-2">
        {h.map((v, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t"
            style={{ background: hue, height: `${v}%`, originY: 1 }}
            animate={{ scaleY: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

function Chat({ hue }) {
  const rows = [
    ["w-3/5", false],
    ["w-2/5", true],
    ["w-1/2", false],
    ["w-3/5", true],
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4">
      {rows.map(([w, me], i) => (
        <motion.div
          key={i}
          className={`h-5 rounded-xl ${w} ${me ? "ml-auto" : ""}`}
          style={{ background: me ? hue : "rgba(255,255,255,.12)" }}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      <div className="mt-1 flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-white/40"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}

function Configurator({ hue }) {
  return (
    <div className="flex h-full items-center justify-center" style={{ perspective: 500 }}>
      <motion.div
        className="relative h-20 w-20"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: 360, rotateX: [-18, 18, -18] }}
        transition={{
          rotateY: { duration: 14, repeat: Infinity, ease: "linear" },
          rotateX: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {[
          "rotateY(0deg)",
          "rotateY(90deg)",
          "rotateY(180deg)",
          "rotateY(270deg)",
          "rotateX(90deg)",
          "rotateX(-90deg)",
        ].map((t, i) => (
          <div
            key={i}
            className="absolute inset-0 border"
            style={{
              transform: `${t} translateZ(40px)`,
              borderColor: hue,
              background: `color-mix(in srgb, ${hue} 18%, transparent)`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

const KINDS = { kanban: Kanban, dashboard: Dashboard, chat: Chat, configurator: Configurator };

/** Animated 3D-styled interface concept for projects without screenshots. */
export default function ProjectVisual({ visual, name, className = "" }) {
  const reduce = useReducedMotion();
  const Kind = KINDS[visual?.kind] || Kanban;
  const hue = visual?.hue || "#c6f36b";

  return (
    <div
      role="img"
      aria-label={`${name} animated interface concept`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, color-mix(in srgb, ${hue} 28%, #101110), #101110 70%)`,
        perspective: 900,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <motion.div
        className="relative aspect-[16/10] h-[78%] max-w-[88%] overflow-hidden rounded-xl border border-white/15 bg-[#14161a]/90 shadow-2xl"
        style={{ transformStyle: "preserve-3d", boxShadow: `0 30px 60px -20px ${hue}55` }}
        initial={{ rotateY: -18, rotateX: 10 }}
        animate={reduce ? undefined : { rotateY: [-18, 14, -18], rotateX: [10, -4, 10], y: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-1 border-b border-white/10 px-2.5 py-1.5">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-2 font-mono text-[8px] text-white/40">{name}</span>
        </div>
        <div className="h-[calc(100%-22px)]">
          <Kind hue={hue} />
        </div>
      </motion.div>
    </div>
  );
}
