"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Product, formatPrice } from "@/lib/content";
import { ProductImageFrame } from "@/components/ui/product-image-frame";

export function ProductCard({
  product,
  delay = 0,
}: {
  product: Product;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay }}
      whileTap={{ scale: 0.985 }}
      className="h-full"
    >
      <Link
        href={`/shop/${product.slug}`}
        data-cursor="hover"
        className="flex h-full flex-col gap-3 rounded-[1.5rem] border border-white/8 bg-[#121212] p-2.5 shadow-[0_16px_32px_rgba(0,0,0,0.22)] transition duration-300 active:scale-[0.985] sm:p-3"
      >
        <ProductImageFrame
          src={product.frontImage}
          alt={product.name}
          sizes="(max-width: 420px) 44vw, (max-width: 768px) 28vw, 20vw"
        />
        <div className="flex flex-1 flex-col justify-between gap-2 px-1 pb-1">
          <div className="space-y-1">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#FF2E2E]">
              {product.tag}
            </p>
            <h3 className="text-sm font-bold leading-5 text-white sm:text-base">
              {product.name}
            </h3>
          </div>
          <div className="flex items-end justify-between gap-2">
            <p className="text-sm font-semibold text-white sm:text-base">
              {formatPrice(product.price)}
            </p>
            <span className="text-[0.62rem] uppercase tracking-[0.22em] text-white/46">
              {product.color}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
