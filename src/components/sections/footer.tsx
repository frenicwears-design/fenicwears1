import Link from "next/link";
import { socialLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="section-shell bottom-safe py-8">
      <div className="flex flex-col gap-5 border-t border-white/8 py-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display-font text-xl font-semibold uppercase tracking-[0.2em] text-white">
            Frenic
          </p>
          <p className="mt-2 text-sm text-white/48">
            Anime streetwear store built for mobile-first drops.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {socialLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              data-cursor="hover"
              className="text-sm font-medium text-white/56 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
