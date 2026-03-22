import { Footer } from "@/components/sections/footer";
import { PageTransition } from "@/components/ui/page-transition";
import { ProductCard } from "@/components/ui/product-card";
import { products } from "@/lib/content";

const filters = ["All", "White", "Black", "Anime"];

export default function ShopPage() {
  return (
    <PageTransition>
      <main className="relative overflow-x-clip pt-24">
        <section className="section-shell space-y-5">
          <div className="space-y-2">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
              Shop
            </p>
            <h1 className="display-font text-[clamp(2.1rem,9vw,4rem)] font-semibold leading-[0.95] tracking-[-0.07em] text-white">
              Anime streetwear drop
            </h1>
            <p className="max-w-xl text-sm leading-7 text-white/62">
              Two-column mobile grid, original tee artwork, dark product frames,
              and fast tap targets across the full collection.
            </p>
          </div>

          <div className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {filters.map((filter, index) => (
              <span
                key={filter}
                className={`inline-flex min-h-10 shrink-0 items-center rounded-full px-4 text-sm font-medium ${
                  index === 0
                    ? "bg-[#FF2E2E] text-white"
                    : "border border-white/10 bg-white/[0.03] text-white/68"
                }`}
              >
                {filter}
              </span>
            ))}
          </div>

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
        <Footer />
      </main>
    </PageTransition>
  );
}
