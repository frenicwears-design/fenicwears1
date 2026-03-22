"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProductImageFrame } from "@/components/ui/product-image-frame";

export function Hero() {
  return (
    <section className="section-shell pt-[5.5rem]">
      <div className="grid gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 pt-4"
        >
          <div className="inline-flex rounded-full border border-[#FF2E2E]/30 bg-[#FF2E2E]/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#FF6C6C]">
            New anime drop live
          </div>
          <div className="space-y-3">
            <h1 className="display-font max-w-[12ch] text-[clamp(2.4rem,11vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.08em] text-white">
              Real streetwear. Zero gallery energy.
            </h1>
            <p className="max-w-xl text-sm leading-7 text-white/68 sm:text-base">
              FRENIC is now a mobile-first anime streetwear store built around
              clean product framing, fast one-hand shopping, and original tee
              graphics that stay untouched.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/shop"
              data-cursor="hover"
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition active:scale-[0.98] sm:flex-none"
            >
              Shop Drop
            </Link>
            <Link
              href="/contact"
              data-cursor="hover"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition active:scale-[0.98]"
            >
              Contact
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="luxury-panel overflow-hidden rounded-[1.75rem] p-3"
        >
          <ProductImageFrame
            src="/products/brand-hero.jpeg"
            alt="FRENIC brand banner"
            sizes="100vw"
            priority
            roundedClassName="rounded-[1.2rem]"
            imageClassName="object-cover p-0"
          />
          <div className="grid grid-cols-3 gap-2 px-1 pb-1 pt-4 text-center">
            <div className="rounded-2xl bg-white/[0.03] px-2 py-3">
              <p className="text-lg font-bold text-white">04</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-white/46">
                Tees live
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] px-2 py-3">
              <p className="text-lg font-bold text-white">2-Way</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-white/46">
                Front/back
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.03] px-2 py-3">
              <p className="text-lg font-bold text-white">INR</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-white/46">
                Cash ready
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
