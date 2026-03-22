export const sizeOptions = ["S", "M", "L", "XL"] as const;

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  color: string;
  tag: string;
  description: string;
  fit: string;
  material: string;
  frontImage: string;
  backImage: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    slug: "scout-regiment-tee",
    name: "Scout Regiment Tee",
    subtitle: "Monochrome titan drop",
    price: 2499,
    color: "White",
    tag: "Attack mode",
    description:
      "A clean white oversized tee with a distorted front wordmark and full-scale wing graphic on the back. Built for a minimal fit up front and a louder exit on the turn.",
    fit: "Oversized street fit",
    material: "240 GSM cotton feel",
    frontImage: "/products/scout-regiment-front.jpeg",
    backImage: "/products/scout-regiment-back.jpeg",
    featured: true,
  },
  {
    slug: "itachi-portrait-tee",
    name: "Itachi Portrait Tee",
    subtitle: "Silent clan issue",
    price: 2699,
    color: "White",
    tag: "Naruto capsule",
    description:
      "Minimal crest placement on the chest with an illustrated Itachi back print for a balanced front-to-back composition that still feels wearable daily.",
    fit: "Relaxed box fit",
    material: "Midweight jersey",
    frontImage: "/products/itachi-crest-front.jpeg",
    backImage: "/products/itachi-portrait-back.jpeg",
    featured: true,
  },
  {
    slug: "uchiha-inferno-tee",
    name: "Uchiha Inferno Tee",
    subtitle: "Crimson back graphic",
    price: 2799,
    color: "Black",
    tag: "Redline drop",
    description:
      "Black body, red energy, and a high-contrast back print that hits like a poster panel. Designed for maximum graphic impact without crowding the silhouette.",
    fit: "Oversized drop shoulder",
    material: "Heavy cotton blend",
    frontImage: "/products/uchiha-red-front.jpeg",
    backImage: "/products/uchiha-red-back.jpeg",
    featured: false,
  },
  {
    slug: "sukuna-script-tee",
    name: "Sukuna Script Tee",
    subtitle: "Cursed energy release",
    price: 2899,
    color: "Black",
    tag: "JJK capsule",
    description:
      "Small and sinister from the front, explosive on the back. The contrast-heavy print keeps the product page sharp without changing the original artwork.",
    fit: "Wide oversized cut",
    material: "Dense combed cotton",
    frontImage: "/products/sukuna-script-front.jpeg",
    backImage: "/products/sukuna-script-back.jpeg",
    featured: true,
  },
];

export const storeHighlights = [
  {
    title: "Mobile-first by default",
    body: "Reachable actions, large tap targets, and compact product-first spacing tuned for 360px to 420px screens.",
  },
  {
    title: "Original art preserved",
    body: "Every tee uses the original uploaded visuals with `object-contain`, equal padding, and a consistent dark frame.",
  },
  {
    title: "Quick-drop checkout flow",
    body: "Fast product cards, sticky add-to-cart, and a cart experience that keeps decisions visible without visual clutter.",
  },
];

export const contactChannels = [
  { label: "Instagram", value: "@frenic.store", href: "https://instagram.com" },
  { label: "Mail", value: "support@frenic.store", href: "mailto:support@frenic.store" },
  { label: "WhatsApp", value: "+91 90000 00000", href: "https://wa.me/919000000000" },
];

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Discord", href: "https://discord.com" },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
