"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Cart", href: "/cart" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const { itemCount } = useCart();
  const [isSolid, setIsSolid] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsSolid(latest > 18);
  });

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="section-shell pt-3">
          <div
            className={`flex items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 ${
              isSolid
                ? "border-white/8 bg-black/80 shadow-[0_12px_40px_rgba(0,0,0,0.32)] backdrop-blur-2xl"
                : "border-white/6 bg-black/45 backdrop-blur-xl"
            }`}
          >
            <Link href="/" className="flex items-center gap-3" data-cursor="hover">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-sm font-black uppercase tracking-[0.18em] text-white">
                F
              </div>
              <div className="space-y-0.5">
                <p className="display-font text-base font-semibold uppercase tracking-[0.22em] text-white">
                  Frenic
                </p>
                <p className="text-[0.62rem] uppercase tracking-[0.28em] text-white/46">
                  Streetwear store
                </p>
              </div>
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  data-cursor="hover"
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive(item.href)
                      ? "bg-[#FF2E2E] text-white"
                      : "text-white/72 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/cart"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition hover:border-[#FF2E2E]/70 hover:bg-white/[0.06]"
            >
              Cart
              <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-[#FF2E2E] px-1.5 py-0.5 text-[0.68rem]">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
      </motion.header>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/8 bg-black/90 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-2xl md:hidden">
        <div className="grid grid-cols-4 gap-2">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const isCart = item.href === "/cart";

            return (
              <motion.div key={item.href} whileTap={{ scale: 0.96 }}>
                <Link
                  href={item.href}
                  className={`flex min-h-14 flex-col items-center justify-center rounded-2xl px-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition ${
                    active
                      ? "bg-[#FF2E2E] text-white"
                      : "bg-white/[0.03] text-white/64"
                  }`}
                >
                  <span>{item.label}</span>
                  {isCart ? (
                    <span className="mt-1 text-[0.62rem] text-white/88">
                      {itemCount} item{itemCount === 1 ? "" : "s"}
                    </span>
                  ) : (
                    <span className="mt-1 text-[0.62rem] text-current/80">
                      {active ? "Open" : "Go"}
                    </span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </nav>
    </>
  );
}
