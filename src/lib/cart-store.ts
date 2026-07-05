import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./types";

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  image?: string;
  quantity: number;
}

interface CartState {
  lines: CartLine[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.productId === product.id);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.productId === product.id
                  ? { ...l, quantity: l.quantity + quantity }
                  : l,
              ),
            };
          }
          return {
            lines: [
              ...state.lines,
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                unitPrice: product.price,
                image: product.images[0],
                quantity,
              },
            ],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          lines: state.lines.filter((l) => l.productId !== productId),
        })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((l) => l.productId !== productId)
              : state.lines.map((l) =>
                  l.productId === productId ? { ...l, quantity } : l,
                ),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "hamza-cart" },
  ),
);

export function selectCartCount(s: { lines: CartLine[] }) {
  return s.lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function selectCartSubtotal(s: { lines: CartLine[] }) {
  return s.lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0);
}
