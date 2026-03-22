import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import { PageTransition } from "@/components/ui/page-transition";

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="relative overflow-x-clip pt-24">
        <section className="section-shell">
          <div className="space-y-2 pb-5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
              Contact
            </p>
            <h1 className="display-font text-[clamp(2rem,8vw,3.8rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-white">
              Talk to the FRENIC team
            </h1>
            <p className="max-w-xl text-sm leading-7 text-white/62">
              Use the same mobile-friendly spacing and input system as the rest
              of the store for support, bulk orders, or collaboration requests.
            </p>
          </div>
        </section>
        <ContactSection />
        <Footer />
      </main>
    </PageTransition>
  );
}
