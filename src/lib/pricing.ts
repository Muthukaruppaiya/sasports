import type { Product } from "@/data/products";
import { siteConfig } from "@/data/site";

export const FREE_SHIPPING_THRESHOLD = 5000;
export const FLAT_SHIPPING_FEE = 149;

export function getUnitPrice(product: Product): number {
  if (typeof product.price === "number" && product.price > 0) {
    return product.price;
  }
  return 0;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: siteConfig.commerce.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calcSubtotal(
  items: { product: Product; quantity: number }[]
): number {
  return items.reduce(
    (sum, item) => sum + getUnitPrice(item.product) * item.quantity,
    0
  );
}

export function calcShippingFee(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}

export function calcOrderTotals(
  items: { product: Product; quantity: number }[]
) {
  const subtotal = calcSubtotal(items);
  const shippingFee = calcShippingFee(subtotal);
  const total = subtotal + shippingFee;
  return { subtotal, shippingFee, total };
}
