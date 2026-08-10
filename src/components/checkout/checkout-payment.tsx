"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, Landmark, Wallet } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { useCheckout } from "@/components/checkout/checkout-provider";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { OrderTotals } from "@/components/checkout/order-totals";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatINR, calcOrderTotals } from "@/lib/pricing";
import type { PaymentMethod } from "@/lib/orders";

const methods: {
  id: PaymentMethod;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "upi",
    label: "UPI",
    hint: "GPay / PhonePe / Paytm",
    icon: Wallet,
  },
  {
    id: "card",
    label: "Card",
    hint: "Debit / Credit card",
    icon: CreditCard,
  },
  {
    id: "cod",
    label: "Cash on Delivery",
    hint: "Pay when kit arrives",
    icon: Landmark,
  },
];

export function CheckoutPayment() {
  const router = useRouter();
  const { clearCart } = useCart();
  const {
    items,
    shipping,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
    clearCartOnSuccess,
  } = useCheckout();

  const [method, setMethod] = React.useState<PaymentMethod>(
    paymentMethod ?? "upi"
  );
  const [upiId, setUpiId] = React.useState("");
  const [cardName, setCardName] = React.useState("");
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvv, setCardCvv] = React.useState("");
  const [processing, setProcessing] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (items.length === 0) {
      router.replace("/checkout");
      return;
    }
    if (!shipping) {
      router.replace("/checkout");
    }
  }, [items.length, shipping, router]);

  if (items.length === 0 || !shipping) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center text-muted">
        Preparing checkout…
      </div>
    );
  }

  const { total } = calcOrderTotals(items);

  const onPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (method === "upi" && !upiId.trim().includes("@")) {
      setError("Enter a valid UPI ID (e.g. name@upi).");
      return;
    }
    if (method === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length < 16 || !cardName.trim() || !cardExpiry || cardCvv.length < 3) {
        setError("Enter complete card details to continue.");
        return;
      }
    }

    setProcessing(true);
    setPaymentMethod(method);

    // Simulated payment gateway processing
    await new Promise((r) => setTimeout(r, 1200));

    const order = placeOrder(method);
    if (!order) {
      setProcessing(false);
      setError("Could not place order. Please review your details.");
      return;
    }

    if (clearCartOnSuccess) {
      clearCart();
    }

    router.push(`/checkout/confirmation?order=${encodeURIComponent(order.id)}`);
  };

  const field =
    "w-full rounded-xl border border-sky/25 bg-white px-3 py-2.5 text-sm text-navy outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/30";

  return (
    <div className="bg-ice py-10">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <CheckoutSteps current={2} />
        <div className="mb-8">
          <h1 className="font-display text-4xl tracking-wide text-navy md:text-5xl">
            Payment
          </h1>
        </div>

        <form
          onSubmit={onPay}
          className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6">
            <section className="rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6">
              <h2 className="font-display text-2xl tracking-wide text-navy">
                Choose payment method
              </h2>
              <div className="mt-4 grid gap-3">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition",
                      method === m.id
                        ? "border-navy bg-sky/10 shadow-[3px_3px_0_0_#4DB8E8]"
                        : "border-sky/20 bg-white hover:border-sky"
                    )}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white">
                      <m.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy">
                        {m.label}
                      </span>
                      <span className="text-xs text-muted">{m.hint}</span>
                    </span>
                  </button>
                ))}
              </div>

              {method === "upi" ? (
                <div className="mt-5">
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    UPI ID
                  </label>
                  <input
                    className={field}
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </div>
              ) : null}

              {method === "card" ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                      Name on card
                    </span>
                    <input
                      className={field}
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                    />
                  </label>
                  <label className="sm:col-span-2">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                      Card number
                    </span>
                    <input
                      className={field}
                      inputMode="numeric"
                      placeholder="ACCT-000015"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                  </label>
                  <label>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                      Expiry
                    </span>
                    <input
                      className={field}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                    />
                  </label>
                  <label>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                      CVV
                    </span>
                    <input
                      className={field}
                      inputMode="numeric"
                      placeholder="123"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                    />
                  </label>
                </div>
              ) : null}

              {method === "cod" ? (
                <p className="mt-5 rounded-xl bg-ice px-4 py-3 text-sm text-muted">
                  Pay {formatINR(total)} in cash when your order is delivered.
                  No online charge now.
                </p>
              ) : null}

              {error ? (
                <p className="mt-4 text-sm font-medium text-ball-red">{error}</p>
              ) : null}
            </section>

            <section className="rounded-2xl border border-sky/15 bg-white p-5 text-sm text-muted shadow-soft sm:p-6">
              <h3 className="font-semibold text-navy">Deliver to</h3>
              <p className="mt-2 text-navy">
                {shipping.fullName} · {shipping.phone}
              </p>
              <p className="mt-1">
                {shipping.addressLine1}
                {shipping.addressLine2 ? `, ${shipping.addressLine2}` : ""}
              </p>
              <p>
                {shipping.city}, {shipping.state} — {shipping.pincode}
              </p>
              <Link
                href="/checkout"
                className="mt-3 inline-block font-semibold text-sky-dark hover:text-navy"
              >
                Edit summary →
              </Link>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl tracking-wide text-navy">
              Pay now
            </h2>
            <div className="mt-4">
              <OrderTotals items={items} />
            </div>
            <Button
              type="submit"
              size="lg"
              className="mt-6 w-full"
              disabled={processing}
            >
              {processing
                ? "Processing…"
                : method === "cod"
                  ? "Place COD Order"
                  : `Pay ${formatINR(total)}`}
            </Button>
          </aside>
        </form>
      </div>
    </div>
  );
}
