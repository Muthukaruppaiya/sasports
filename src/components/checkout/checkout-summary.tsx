"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCheckout } from "@/components/checkout/checkout-provider";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { OrderTotals } from "@/components/checkout/order-totals";
import { ProductImage } from "@/components/ui/product-placeholder";
import { Button } from "@/components/ui/button";
import { formatINR, getUnitPrice } from "@/lib/pricing";
import type { ShippingAddress } from "@/lib/orders";

export function CheckoutSummary() {
  const router = useRouter();
  const {
    items,
    shipping,
    updateCheckoutItem,
    removeCheckoutItem,
    setShipping,
  } = useCheckout();

  const [form, setForm] = React.useState<ShippingAddress>({
    fullName: shipping?.fullName ?? "",
    phone: shipping?.phone ?? "",
    email: shipping?.email ?? "",
    addressLine1: shipping?.addressLine1 ?? "",
    addressLine2: shipping?.addressLine2 ?? "",
    city: shipping?.city ?? "",
    state: shipping?.state ?? "",
    pincode: shipping?.pincode ?? "",
  });
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!shipping) return;
    setForm(shipping);
  }, [shipping]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl tracking-wide text-navy">
          Your bag is empty
        </h1>
        <p className="mt-3 text-muted">
          Add products to continue to checkout.
        </p>
        <Button asChild className="mt-8">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  const onContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.addressLine1.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.pincode.trim()
    ) {
      setError("Please fill in all required delivery details.");
      return;
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      setError("Enter a valid 6-digit pincode.");
      return;
    }
    setError("");
    setShipping({
      ...form,
      phone: form.phone.replace(/\s/g, ""),
      pincode: form.pincode.trim(),
    });
    router.push("/checkout/payment");
  };

  const field =
    "w-full rounded-xl border border-sky/25 bg-white px-3 py-2.5 text-sm text-navy outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/30";

  return (
    <div className="bg-ice py-10">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <CheckoutSteps current={1} />
        <div className="mb-8">
          <h1 className="font-display text-4xl tracking-wide text-navy md:text-5xl">
            Order Summary
          </h1>
        </div>

        <form
          onSubmit={onContinue}
          className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6">
            <section className="rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6">
              <h2 className="font-display text-2xl tracking-wide text-navy">
                Items
              </h2>
              <ul className="mt-4 space-y-4">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.size ?? ""}`}
                    className="flex gap-3 border-b border-sky/10 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-sky/15">
                      <ProductImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold uppercase tracking-wider text-sky-dark">
                        {item.product.brand}
                      </p>
                      <p className="truncate font-semibold text-navy">
                        {item.product.name}
                      </p>
                      {item.size ? (
                        <p className="text-xs text-muted">Size: {item.size}</p>
                      ) : null}
                      <p className="mt-1 text-sm font-bold text-navy">
                        {formatINR(getUnitPrice(item.product))}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          className="rounded-full border border-sky/20 p-1 hover:bg-sky/10"
                          onClick={() =>
                            updateCheckoutItem(
                              item.product.id,
                              item.quantity - 1,
                              item.size
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="rounded-full border border-sky/20 p-1 hover:bg-sky/10"
                          onClick={() =>
                            updateCheckoutItem(
                              item.product.id,
                              item.quantity + 1,
                              item.size
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="ml-auto p-1 text-muted hover:text-ball-red"
                          onClick={() =>
                            removeCheckoutItem(item.product.id, item.size)
                          }
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6">
              <h2 className="font-display text-2xl tracking-wide text-navy">
                Delivery details
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Full name *
                  </span>
                  <input
                    className={field}
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, fullName: e.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Phone *
                  </span>
                  <input
                    className={field}
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    inputMode="tel"
                    required
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Email *
                  </span>
                  <input
                    type="email"
                    className={field}
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    required
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Address line 1 *
                  </span>
                  <input
                    className={field}
                    value={form.addressLine1}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, addressLine1: e.target.value }))
                    }
                    required
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Address line 2
                  </span>
                  <input
                    className={field}
                    value={form.addressLine2}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, addressLine2: e.target.value }))
                    }
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    City *
                  </span>
                  <input
                    className={field}
                    value={form.city}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, city: e.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    State *
                  </span>
                  <input
                    className={field}
                    value={form.state}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, state: e.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Pincode *
                  </span>
                  <input
                    className={field}
                    value={form.pincode}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, pincode: e.target.value }))
                    }
                    inputMode="numeric"
                    required
                  />
                </label>
              </div>
              {error ? (
                <p className="mt-3 text-sm font-medium text-ball-red">{error}</p>
              ) : null}
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-sky/15 bg-white p-5 shadow-soft sm:p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl tracking-wide text-navy">
              Bill summary
            </h2>
            <div className="mt-4">
              <OrderTotals items={items} />
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full">
              Continue to Payment
            </Button>
            <Button asChild variant="ghost" className="mt-2 w-full">
              <Link href="/shop">Keep shopping</Link>
            </Button>
          </aside>
        </form>
      </div>
    </div>
  );
}
