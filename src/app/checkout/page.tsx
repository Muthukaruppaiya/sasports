import type { Metadata } from "next";
import { CheckoutSummary } from "@/components/checkout/checkout-summary";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your SA Sports order summary and delivery details.",
};

export default function CheckoutPage() {
  return <CheckoutSummary />;
}
