import type { Metadata } from "next";
import { Inter_Tight, Manrope } from "next/font/google";
import { CartProvider } from "@/components/providers/cart-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import "./globals.css";

const displayFont = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FRENIC | Anime Streetwear Store",
  description:
    "Mobile-first anime streetwear store for FRENIC with dark product-focused layouts, swipeable product pages, and a conversion-ready cart flow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <CartProvider>
          <ScrollProgress />
          <CustomCursor />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 opacity-50"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,46,46,0.16),_transparent_24%),radial-gradient(circle_at_85%_0%,_rgba(255,255,255,0.05),_transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_25%)]" />
            <div className="grain-layer" />
          </div>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
