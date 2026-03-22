"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/components/providers/cart-provider";
import { Product, formatPrice, sizeOptions } from "@/lib/content";
import { ProductGallery } from "@/components/ui/product-gallery";
import { SizeSelector } from "@/components/ui/size-selector";

type SizeOption = (typeof sizeOptions)[number];

export function ProductDetailView({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<SizeOption>("M");
  const [added, setAdded] = useState(false);

  return (
    <div className="bottom-safe">
      <section className="section-shell pt-[5.5rem]">
        <div className="space-y-5">
          <ProductGallery
            name={product.name}
            images={[product.frontImage, product.backImage]}
          />

          <div className="luxury-panel rounded-[1.75rem] p-5">
            <div className="space-y-2">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
                {product.tag}
              </p>
              <h1 className="display-font text-[clamp(1.9rem,8vw,3rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
                {product.name}
              </h1>
              <p className="text-base font-semibold text-white">
                {formatPrice(product.price)}
              </p>
            </div>

            <div className="mt-5 grid gap-4 border-t border-white/8 pt-5">
              <div className="space-y-2">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/42">
                  Select size
                </p>
                <SizeSelector
                  value={selectedSize}
                  onChange={(size) => setSelectedSize(size)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-[1.4rem] bg-white/[0.03] p-3">
                <div>
                  <p className="text-[0.64rem] uppercase tracking-[0.2em] text-white/42">
                    Fit
                  </p>
                  <p className="mt-1 text-sm text-white/78">{product.fit}</p>
                </div>
                <div>
                  <p className="text-[0.64rem] uppercase tracking-[0.2em] text-white/42">
                    Fabric
                  </p>
                  <p className="mt-1 text-sm text-white/78">{product.material}</p>
                </div>
              </div>

              <p className="text-sm leading-7 text-white/64">
                {product.description}
              </p>
            </div>
          </div>

          <div className="grid gap-3 rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Shipping note</p>
              <span className="text-[0.68rem] uppercase tracking-[0.2em] text-white/46">
                3-5 days
              </span>
            </div>
            <p className="text-sm leading-7 text-white/58">
              Original graphics stay intact. Images are shown in full with no
              crop or stretch so the print placement feels trustworthy before
              checkout.
            </p>
            <Link
              href="/cart"
              className="text-sm font-semibold text-[#FF6C6C]"
              data-cursor="hover"
            >
              Go to cart
            </Link>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-[calc(5.6rem+env(safe-area-inset-bottom))] z-50 px-4 md:bottom-6 md:left-auto md:right-6 md:w-[24rem]">
        <div className="rounded-[1.4rem] border border-white/8 bg-black/92 p-3 shadow-[0_16px_50px_rgba(0,0,0,0.32)] backdrop-blur-2xl">
          <div className="mb-3 flex items-center justify-between px-1">
            <div>
              <p className="text-[0.64rem] uppercase tracking-[0.2em] text-white/42">
                Selected
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Size {selectedSize}
              </p>
            </div>
            <p className="text-sm font-semibold text-white">
              {formatPrice(product.price)}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              addItem(product.slug, selectedSize);
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1400);
            }}
            className="min-h-[3.25rem] w-full rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white"
          >
            {added ? "Added to cart" : "Add to Cart"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
