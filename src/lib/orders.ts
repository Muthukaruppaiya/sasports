import type { Product } from "@/data/products";
import { calcOrderTotals, getUnitPrice } from "@/lib/pricing";

export type ShippingAddress = {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type PaymentMethod = "upi" | "card" | "cod";

export type CheckoutLine = {
  product: Product;
  quantity: number;
  size?: string;
};

export type OrderLine = {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  size?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type PlacedOrder = {
  id: string;
  createdAt: string;
  items: OrderLine[];
  shipping: ShippingAddress;
  paymentMethod: PaymentMethod;
  paymentStatus: "paid" | "pending";
  subtotal: number;
  shippingFee: number;
  total: number;
};

export const CHECKOUT_DRAFT_KEY = "sa-checkout-draft";
export const LAST_ORDER_KEY = "sa-last-order";

export function createOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SA-${stamp}-${rand}`;
}

export function toOrderLines(items: CheckoutLine[]): OrderLine[] {
  return items.map((item) => {
    const unitPrice = getUnitPrice(item.product);
    return {
      productId: item.product.id,
      slug: item.product.slug,
      name: item.product.name,
      brand: item.product.brand,
      image: item.product.image,
      size: item.size,
      quantity: item.quantity,
      unitPrice,
      lineTotal: unitPrice * item.quantity,
    };
  });
}

export function buildOrder(input: {
  items: CheckoutLine[];
  shipping: ShippingAddress;
  paymentMethod: PaymentMethod;
}): PlacedOrder {
  const { subtotal, shippingFee, total } = calcOrderTotals(input.items);
  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    items: toOrderLines(input.items),
    shipping: input.shipping,
    paymentMethod: input.paymentMethod,
    paymentStatus: input.paymentMethod === "cod" ? "pending" : "paid",
    subtotal,
    shippingFee,
    total,
  };
}

export function saveLastOrder(order: PlacedOrder) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // ignore
  }
}

export function loadLastOrder(): PlacedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlacedOrder;
  } catch {
    return null;
  }
}
