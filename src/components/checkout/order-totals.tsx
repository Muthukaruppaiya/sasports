"use client";

import {
  FREE_SHIPPING_THRESHOLD,
  calcOrderTotals,
  formatINR,
} from "@/lib/pricing";
import type { CheckoutLine } from "@/lib/orders";

export function OrderTotals({ items }: { items: CheckoutLine[] }) {
  const { subtotal, shippingFee, total } = calcOrderTotals(items);
  const remainingForFree =
    subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD
      ? FREE_SHIPPING_THRESHOLD - subtotal
      : 0;

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between text-muted">
        <span>Subtotal</span>
        <span className="font-semibold text-navy">{formatINR(subtotal)}</span>
      </div>
      <div className="flex justify-between text-muted">
        <span>Shipping</span>
        <span className="font-semibold text-navy">
          {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
        </span>
      </div>
      {remainingForFree > 0 ? (
        <p className="text-xs text-sky-dark">
          Add {formatINR(remainingForFree)} more for free shipping.
        </p>
      ) : null}
      <div className="flex justify-between border-t border-sky/20 pt-3 text-base font-bold text-navy">
        <span>Total</span>
        <span>{formatINR(total)}</span>
      </div>
    </div>
  );
}
