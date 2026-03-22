"use client";

import { motion } from "framer-motion";
import { sizeOptions } from "@/lib/content";

type SizeOption = (typeof sizeOptions)[number];

type SizeSelectorProps = {
  value: SizeOption;
  onChange: (size: SizeOption) => void;
};

export function SizeSelector({ value, onChange }: SizeSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {sizeOptions.map((size) => (
        <motion.button
          key={size}
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => onChange(size)}
          className={`rounded-2xl border px-0 py-3 text-sm font-semibold transition ${
            value === size
              ? "border-[#FF2E2E] bg-[#FF2E2E] text-white"
              : "border-white/10 bg-white/[0.03] text-white/78"
          }`}
        >
          {size}
        </motion.button>
      ))}
    </div>
  );
}
