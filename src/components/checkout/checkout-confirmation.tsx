"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useCheckout } from "@/components/checkout/checkout-provider";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-placeholder";
import { formatINR } from "@/lib/pricing";
import { loadLastOrder, type PlacedOrder } from "@/lib/orders";
import { whatsappLink } from "@/lib/whatsapp";

function paymentLabel(method: PlacedOrder["paymentMethod"]) {
  if (method === "upi") return "UPI";
  if (method === "card") return "Card";
  return "Cash on Delivery";
}

export function CheckoutConfirmation() {
  const searchParams = useSearchParams();
  const { lastOrder, setLastOrder } = useCheckout();
  const [order, setOrder] = React.useState<PlacedOrder | null>(lastOrder);

  React.useEffect(() => {
    if (lastOrder) {
      setOrder(lastOrder);
      return;
    }
    const stored = loadLastOrder();
    if (stored) {
      setOrder(stored);
      setLastOrder(stored);
    }
  }, [lastOrder, setLastOrder]);

  const orderId = searchParams.get("order");
  const matched =
    order && (!orderId || order.id === orderId) ? order : null;

  if (!matched) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl tracking-wide text-navy">
          No order found
        </h1>
        <p className="mt-3 text-muted">
          Complete checkout to see your confirmation here.
        </p>
        <Button asChild className="mt-8">
          <Link href="/shop">Shop Range</Link>
        </Button>
      </div>
    );
  }

  const waMessage = `Hi SA Sports! I placed order ${matched.id}. Please confirm dispatch.`;

  return (
    <div className="bg-ice py-10">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <CheckoutSteps current={3} />

        <div className="rounded-3xl border border-sky/15 bg-white p-6 text-center shadow-soft sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky/15 text-sky-dark">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 font-display text-4xl tracking-wide text-navy md:text-5xl">
            Thank you, {matched.shipping.fullName.split(" ")[0]}!
          </h1>
          <p className="mt-3 text-muted">
            Your order{" "}
            <span className="font-semibold text-navy">{matched.id}</span> is{" "}
            {matched.paymentStatus === "paid" ? "paid" : "placed (COD)"}.
          </p>

          <div className="mx-auto mt-8 grid max-w-lg gap-3 rounded-2xl bg-ice p-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Payment</span>
              <span className="font-semibold text-navy">
                {paymentLabel(matched.paymentMethod)} ·{" "}
                {matched.paymentStatus === "paid" ? "Paid" : "Pending"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Total</span>
              <span className="font-bold text-navy">
                {formatINR(matched.total)}
              </span>
            </div>
            <div className="border-t border-sky/20 pt-3 text-muted">
              <p className="font-semibold text-navy">Ship to</p>
              <p className="mt-1">
                {matched.shipping.addressLine1}
                {matched.shipping.addressLine2
                  ? `, ${matched.shipping.addressLine2}`
                  : ""}
              </p>
              <p>
                {matched.shipping.city}, {matched.shipping.state} —{" "}
                {matched.shipping.pincode}
              </p>
            </div>
          </div>
        </div>

        <section className="mt-6 rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6">
          <h2 className="font-display text-2xl tracking-wide text-navy">
            Items ordered
          </h2>
          <ul className="mt-4 space-y-4">
            {matched.items.map((item) => (
              <li
                key={`${item.productId}-${item.size ?? ""}`}
                className="flex gap-3 border-b border-sky/10 pb-4 last:border-0"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-1 ring-sky/15">
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-navy">{item.name}</p>
                  <p className="text-xs text-muted">
                    {item.brand}
                    {item.size ? ` · Size ${item.size}` : ""} · Qty{" "}
                    {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 font-semibold text-navy">
                  {formatINR(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/shop">Continue shopping</Link>
          </Button>
          <Button asChild size="lg" variant="whatsapp">
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Share order on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
