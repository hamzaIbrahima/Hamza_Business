import type { Address, Order, PaymentMethod } from "../types";
import { apiFetch, USE_MOCKS } from "./client";

export interface CreateOrderPayload {
  customerEmail: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  items: Array<{ productId: string; quantity: number }>;
}

export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  if (USE_MOCKS) {
    await new Promise((r) => setTimeout(r, 500));
    const now = new Date().toISOString();
    return {
      id: `mock_${Date.now()}`,
      reference: `HB-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`,
      customerEmail: payload.customerEmail,
      customerName: payload.customerName,
      items: payload.items.map((i) => ({
        productId: i.productId,
        productName: "Produit",
        unitPrice: 0,
        quantity: i.quantity,
        subtotal: 0,
      })),
      subtotal: 0,
      shippingFee: 0,
      total: 0,
      status: "pending",
      paymentMethod: payload.paymentMethod,
      paymentStatus: "pending",
      shippingAddress: payload.shippingAddress,
      createdAt: now,
      updatedAt: now,
    };
  }

  return apiFetch<Order>("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getOrder(id: string): Promise<Order> {
  return apiFetch<Order>(`/api/orders/${encodeURIComponent(id)}`);
}

export async function listOrders(): Promise<Order[]> {
  return apiFetch<Order[]>("/api/orders");
}