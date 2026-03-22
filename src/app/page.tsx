import { BrandManifesto } from "@/components/sections/brand-manifesto";
import { ContactSection } from "@/components/sections/contact-section";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { PageTransition } from "@/components/ui/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <main className="relative overflow-x-clip">
        <Hero />
        <BrandManifesto />
        <PortfolioGrid />
        <FeaturedProjects />
        <ContactSection />
        <Footer />
      </main>
    </PageTransition>
  );
}
