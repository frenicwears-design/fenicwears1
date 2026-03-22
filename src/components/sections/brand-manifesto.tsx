import { storeHighlights } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

export function BrandManifesto() {
  return (
    <section className="section-shell py-2 sm:py-4">
      <div className="grid gap-3">
        {storeHighlights.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <article className="luxury-panel rounded-[1.5rem] p-4 sm:p-5">
              <p className="text-sm font-bold text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-7 text-white/64">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
