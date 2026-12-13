"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Cycles through short role descriptors with a flip-in transition. */
export default function RotatingRole({ items, interval = 2400 }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items.length, interval]);

  return (
    <span className="relative inline-flex h-5 overflow-hidden align-bottom" style={{ perspective: 400 }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={items[i]}
          initial={{ rotateX: -90, opacity: 0, y: 8 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: 90, opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap text-accent-text"
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
