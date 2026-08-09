import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SA Sports on WhatsApp for orders, stock checks, engraving and custom jerseys.",
};

export default function ContactPage() {
  return <ContactContent />;
}
