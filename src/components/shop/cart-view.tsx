"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/providers/cart-provider";
import { formatPrice } from "@/lib/content";
import { ProductImageFrame } from "@/components/ui/product-image-frame";

export function CartView() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <section className="section-shell pt-24">
        <div className="luxury-panel rounded-[1.75rem] p-6 text-center">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
            Cart
          </p>
          <h1 className="mt-2 display-font text-3xl font-semibold tracking-[-0.05em] text-white">
            Your cart is empty.
          </h1>
          <p className="mt-3 text-sm leading-7 text-white/62">
            Pick a tee from the drop and it will land here with size and price
            locked in.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white"
          >
            Shop now
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-shell pt-24">
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
            Cart
          </p>
          <h1 className="display-font text-[clamp(1.9rem,8vw,3rem)] font-semibold tracking-[-0.06em] text-white">
            Ready to check out
          </h1>
        </div>

        {items.map((item) => (
          <article
            key={`${item.slug}-${item.size}`}
            className="luxury-panel rounded-[1.75rem] p-3"
          >
            <div className="grid grid-cols-[6.6rem_1fr] gap-3">
              <ProductImageFrame
                src={item.image}
                alt={item.name}
                sizes="8rem"
                roundedClassName="rounded-[1rem]"
              />
              <div className="flex flex-col justify-between gap-3 py-1">
                <div>
                  <h2 className="text-sm font-bold text-white">{item.name}</h2>
                  <p className="mt-1 text-[0.72rem] uppercase tracking-[0.2em] text-white/42">
                    Size {item.size}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {formatPrice(item.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        updateQuantity(item.slug, item.size, item.quantity - 1)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                    >
                      -
                    </motion.button>
                    <span className="w-6 text-center text-sm font-semibold text-white">
                      {item.quantity}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        updateQuantity(item.slug, item.size, item.quantity + 1)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                    >
                      +
                    </motion.button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.slug, item.size)}
                    className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#FF6C6C]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="luxury-panel rounded-[1.75rem] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/62">Subtotal</p>
            <p className="text-lg font-bold text-white">{formatPrice(subtotal)}</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-white/56">
            Shipping and payment collection can be connected next. The cart flow
            is already set up for fast mobile browsing and size-based additions.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            className="mt-4 min-h-12 w-full rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white"
          >
            Proceed to Checkout
          </motion.button>
        </div>
      </div>
    </section>
  );
}
