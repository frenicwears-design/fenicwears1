import Link from "next/link";
import { products } from "@/lib/content";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";

export function PortfolioGrid() {
  return (
    <section id="shop-preview" className="section-shell py-6 sm:py-8">
      <Reveal className="mb-5 flex items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
            Shop
          </p>
          <h2 className="display-font text-[clamp(1.8rem,7vw,3.25rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
            Best sellers
          </h2>
        </div>
        <Link
          href="/shop"
          data-cursor="hover"
          className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/56 transition hover:text-white"
        >
          View all
        </Link>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.slug}
            product={product}
            delay={index * 0.05}
          />
        ))}
      </div>
    </section>
  );
}
