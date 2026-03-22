"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useEffectEvent, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const cursorX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.4 });
  const cursorY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.4 });

  const handlePointerMove = useEffectEvent((event: PointerEvent) => {
    x.set(event.clientX);
    y.set(event.clientY);
    setVisible(true);
  });

  const handlePointerOver = useEffectEvent((event: Event) => {
    const target = event.target as HTMLElement | null;
    setActive(
      Boolean(
        target?.closest("a, button, input, textarea, [data-cursor='hover']"),
      ),
    );
  });

  const handlePointerDown = useEffectEvent(() => {
    setActive(true);
  });

  const handlePointerUp = useEffectEvent(() => {
    setActive(false);
  });

  const handlePointerLeave = useEffectEvent(() => {
    setVisible(false);
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(mediaQuery.matches);

    sync();
    mediaQuery.addEventListener("change", sync);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("mouseout", handlePointerLeave);

    return () => {
      mediaQuery.removeEventListener("change", sync);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("mouseout", handlePointerLeave);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden mix-blend-screen lg:block"
      style={{ x: cursorX, y: cursorY }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: active ? 1.65 : 1,
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative -left-6 -top-6 h-12 w-12 rounded-full border border-[#FF2E2E]/80 bg-[radial-gradient(circle,rgba(255,46,46,0.2),rgba(255,255,255,0.04))] shadow-[0_0_40px_rgba(255,46,46,0.18)]">
        <div className="absolute inset-[0.7rem] rounded-full bg-[#FF2E2E]/34" />
      </div>
    </motion.div>
  );
}
