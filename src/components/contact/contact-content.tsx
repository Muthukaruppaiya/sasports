"use client";

import { MessageCircle, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/whatsapp";

export function ContactContent() {
  return (
    <div className="bg-ice">
      <section className="relative overflow-hidden bg-navy py-16 text-white">
        <div className="absolute inset-0 athletic-stripes opacity-30" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-light">
            Get in Touch
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-wide md:text-7xl">
            Contact
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            WhatsApp is the fastest way to buy, check stock, or start engraving
            / jersey orders.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-3xl bg-navy p-8 text-white shadow-soft">
          <h2 className="font-display text-3xl tracking-wide">Buy on WhatsApp</h2>
          <p className="mt-3 text-white/70">
            Send a message — we confirm stock, size, and pricing instantly.
          </p>
          <Button
            asChild
            size="xl"
            variant="whatsapp"
            className="mt-8 w-full sm:w-auto"
          >
            <a
              href={whatsappLink(
                "Hi SA Sports! I'd like to place an order / ask about stock."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Chat {WHATSAPP_DISPLAY}
            </a>
          </Button>

          <ul className="mt-10 space-y-4 text-sm text-white/70">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition hover:text-white"
              >
                <AtSign className="h-4 w-4 text-bat-orange" />
                @sasports11
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-3xl tracking-wide text-navy">
            Quick message
          </h2>
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const name = (
                form.elements.namedItem("name") as HTMLInputElement
              ).value;
              const message = (
                form.elements.namedItem("message") as HTMLTextAreaElement
              ).value;
              const text = `Hi SA Sports!${name ? `\nName: ${name}` : ""}${
                message ? `\n\n${message}` : ""
              }`;
              window.open(whatsappLink(text), "_blank");
            }}
          >
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-navy">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="mt-1 w-full rounded-xl border border-sky/20 bg-white px-3 py-2.5 outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-sm font-semibold text-navy"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="mt-1 w-full rounded-xl border border-sky/20 bg-white px-3 py-2.5 outline-none focus:border-sky focus:ring-2 focus:ring-sky/20"
                placeholder="What are you looking for?"
              />
            </div>
            <Button type="submit" variant="whatsapp">
              Continue on WhatsApp
            </Button>
          </form>

          <div className="mt-12">
            <h3 className="font-display text-2xl tracking-wide text-navy">
              FAQ
            </h3>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="shipping">
                <AccordionTrigger>Do you ship worldwide?</AccordionTrigger>
                <AccordionContent>
                  Yes — message your location on WhatsApp and we&apos;ll confirm
                  shipping.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="buy">
                <AccordionTrigger>How do I buy?</AccordionTrigger>
                <AccordionContent>
                  Add items to cart or tap Buy Now. Checkout is completed on
                  WhatsApp with live pricing.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="engraving">
                <AccordionTrigger>Can you engrave my bat?</AccordionTrigger>
                <AccordionContent>
                  Yes — send your name or design on WhatsApp to start.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
