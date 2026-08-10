import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutConfirmation } from "@/components/checkout/checkout-confirmation";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "Your SA Sports order has been placed.",
};

export default function CheckoutConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-20 text-center text-muted">
          Loading confirmation…
        </div>
      }
    >
      <CheckoutConfirmation />
    </Suspense>
  );
}
