import type { Product } from "../types";
import { MOCK_PRODUCTS } from "../mock/products";
import { apiFetch, USE_MOCKS } from "./client";

export async function listProducts(): Promise<Product[]> {
  if (USE_MOCKS) {
    await delay(150);
    return MOCK_PRODUCTS.filter((p) => p.active);
  }
  return apiFetch<Product[]>("/api/products");
}

export async function listFeaturedProducts(): Promise<Product[]> {
  if (USE_MOCKS) {
    await delay(100);
    return MOCK_PRODUCTS.filter((p) => p.active && p.featured);
  }
  return apiFetch<Product[]>("/api/products?featured=1");
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (USE_MOCKS) {
    await delay(120);
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
  return apiFetch<Product>(`/api/products/${encodeURIComponent(slug)}`);
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
