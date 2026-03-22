"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { getProductBySlug, sizeOptions } from "@/lib/content";

type SizeOption = (typeof sizeOptions)[number];

type CartEntry = {
  slug: string;
  size: SizeOption;
  quantity: number;
};

type CartItem = CartEntry & {
  name: string;
  price: number;
  image: string;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (slug: string, size: SizeOption) => void;
  removeItem: (slug: string, size: SizeOption) => void;
  updateQuantity: (slug: string, size: SizeOption, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "frenic-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as CartEntry[];
        setEntries(parsed);
      }
    } catch {
      setEntries([]);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(entries));
  }, [entries, isHydrated]);

  const items = entries
    .map((entry) => {
      const product = getProductBySlug(entry.slug);

      if (!product) {
        return null;
      }

      return {
        ...entry,
        name: product.name,
        price: product.price,
        image: product.frontImage,
      };
    })
    .filter((item): item is CartItem => item !== null);

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const addItem = (slug: string, size: SizeOption) => {
    setEntries((current) => {
      const existing = current.find(
        (entry) => entry.slug === slug && entry.size === size,
      );

      if (existing) {
        return current.map((entry) =>
          entry.slug === slug && entry.size === size
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }

      return [...current, { slug, size, quantity: 1 }];
    });
  };

  const removeItem = (slug: string, size: SizeOption) => {
    setEntries((current) =>
      current.filter((entry) => !(entry.slug === slug && entry.size === size)),
    );
  };

  const updateQuantity = (slug: string, size: SizeOption, quantity: number) => {
    if (quantity <= 0) {
      removeItem(slug, size);
      return;
    }

    setEntries((current) =>
      current.map((entry) =>
        entry.slug === slug && entry.size === size
          ? { ...entry, quantity }
          : entry,
      ),
    );
  };

  return (
    <CartContext.Provider
      value={{ items, itemCount, subtotal, addItem, removeItem, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
