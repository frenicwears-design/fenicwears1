import Link from "next/link";
import { products, formatPrice } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { ProductImageFrame } from "@/components/ui/product-image-frame";

export function FeaturedProjects() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 2);

  return (
    <section className="section-shell py-6 sm:py-8">
      <Reveal className="mb-5 space-y-2">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
          Featured
        </p>
        <h2 className="display-font text-[clamp(1.8rem,7vw,3rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
          Hot drop rotation
        </h2>
      </Reveal>

      <div className="grid gap-4">
        {featuredProducts.map((product, index) => (
          <Reveal key={product.slug} delay={index * 0.06}>
            <article className="luxury-panel overflow-hidden rounded-[1.75rem] p-3">
              <div className="grid gap-4 sm:grid-cols-[0.92fr_1.08fr]">
                <ProductImageFrame
                  src={product.backImage}
                  alt={product.name}
                  sizes="(max-width: 640px) 100vw, 40vw"
                  roundedClassName="rounded-[1.2rem]"
                />
                <div className="flex flex-col justify-between gap-4 p-1">
                  <div className="space-y-3">
                    <div className="inline-flex rounded-full border border-[#FF2E2E]/28 bg-[#FF2E2E]/8 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#FF6C6C]">
                      {product.tag}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold leading-tight text-white">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-white/62">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/42">
                          Price
                        </p>
                        <p className="mt-1 text-lg font-bold text-white">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/42">
                          Fit
                        </p>
                        <p className="mt-1 text-sm text-white/74">
                          {product.fit}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/shop/${product.slug}`}
                      data-cursor="hover"
                      className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition active:scale-[0.98] sm:w-auto"
                    >
                      Open product
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
