import type { Metadata } from "next";
import { CheckoutPayment } from "@/components/checkout/checkout-payment";

export const metadata: Metadata = {
  title: "Payment",
  description: "Pay securely for your SA Sports cricket kit order.",
};

export default function CheckoutPaymentPage() {
  return <CheckoutPayment />;
}
