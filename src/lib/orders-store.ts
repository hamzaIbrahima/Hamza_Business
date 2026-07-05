import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order } from "./types";

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearOrders: () => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) =>
        set((state) => ({ orders: [order, ...state.orders] })),
      clearOrders: () => set({ orders: [] }),
    }),
    { name: "hamza-orders" },
  ),
);

export function generateOrderReference(): string {
  const year = new Date().getFullYear();
  const num = String(Math.floor(Math.random() * 9999)).padStart(4, "0");
  return `HB-${year}-${num}`;
}