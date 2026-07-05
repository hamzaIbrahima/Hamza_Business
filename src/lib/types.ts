// Domain types — these double as the API contract for the Laravel backend.

export type Country = "SN" | "MA";

export type ProductCategory =
  | "alimentaire"
  | "cosmetique"
  | "epices"
  | "huiles"
  | "the-cafe";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  category: ProductCategory;
  price: number; // in XOF (FCFA)
  compareAtPrice?: number;
  stock: number;
  unit: string;
  origin: string;
  images: string[];
  featured: boolean;
  active: boolean;
  createdAt: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "card" | "mobile_money" | "cash_on_delivery";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface Address {
  fullName: string;
  phone: string;
  country: Country;
  city: string;
  street: string;
  postalCode?: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage?: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  reference: string;
  customerId?: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  country: Country;
  createdAt: string;
  role?: "admin" | "customer";
}