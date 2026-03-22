import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/sections/footer";
import { ProductDetailView } from "@/components/shop/product-detail-view";
import { PageTransition } from "@/components/ui/page-transition";
import { getProductBySlug, products } from "@/lib/content";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const product = getProductBySlug(slug);

    if (!product) {
      return {
        title: "Product Not Found | FRENIC",
      };
    }

    return {
      title: `${product.name} | FRENIC`,
      description: product.description,
    };
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <PageTransition>
      <main className="relative overflow-x-clip">
        <ProductDetailView product={product} />
        <Footer />
      </main>
    </PageTransition>
  );
}
