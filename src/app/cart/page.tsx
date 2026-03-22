import { CartView } from "@/components/shop/cart-view";
import { Footer } from "@/components/sections/footer";
import { PageTransition } from "@/components/ui/page-transition";

export default function CartPage() {
  return (
    <PageTransition>
      <main className="relative overflow-x-clip">
        <CartView />
        <Footer />
      </main>
    </PageTransition>
  );
}
