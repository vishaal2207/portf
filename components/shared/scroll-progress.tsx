"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-transparent"
      style={{ scaleX }}
    >
      <div className="h-full w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-500 shadow-[0_0_24px_rgba(59,130,246,0.55)]" />
    </motion.div>
  );
}
