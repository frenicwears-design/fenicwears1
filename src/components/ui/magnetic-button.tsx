"use client";

import { ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

type MagneticButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
};

export function MagneticButton({
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });
  const glow = useTransform(y, [-16, 16], [0.72, 1]);

  return (
    <motion.button
      {...props}
      style={{ x: springX, y: springY, opacity: glow }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const offsetX = event.clientX - (bounds.left + bounds.width / 2);
        const offsetY = event.clientY - (bounds.top + bounds.height / 2);

        x.set(offsetX * 0.18);
        y.set(offsetY * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`transition duration-500 ${className ?? ""}`}
    >
      {children}
    </motion.button>
  );
}
