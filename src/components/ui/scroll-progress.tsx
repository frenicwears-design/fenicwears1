"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.22,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="top-bar-glow fixed left-0 right-0 top-0 z-[55] h-px origin-left bg-[linear-gradient(90deg,#ff2e2e_0%,#ff6a6a_100%)]"
    />
  );
}
