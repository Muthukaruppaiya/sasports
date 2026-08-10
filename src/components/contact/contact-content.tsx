"use client";

import { MessageCircle, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, PageSection } from "@/components/layout/page-hero";
import {
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/whatsapp";

export function ContactContent() {
  return (
    <div className="bg-ice">
      <PageHero
        title="Contact"
        subtitle="Reach us on WhatsApp for stock checks, custom orders, or quick support."
      />

      <PageSection>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-navy p-8 text-white shadow-soft">
            <h2 className="font-display text-3xl tracking-wide">WhatsApp</h2>
            <p className="mt-3 text-white/70">
              The fastest way to check availability, sizes, and custom requests.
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

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
            >
              <AtSign className="h-4 w-4 text-bat-orange" />
              @sasports11
            </a>
          </div>

          <div>
            <h2 className="font-display text-3xl tracking-wide text-navy">
              Send a message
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
                    Yes. Share your location and we will confirm shipping
                    options.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="buy">
                  <AccordionTrigger>How do I buy?</AccordionTrigger>
                  <AccordionContent>
                    Add items to your bag or tap Buy Now, then complete checkout
                    online — summary, payment, and confirmation.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="engraving">
                  <AccordionTrigger>Can you engrave my bat?</AccordionTrigger>
                  <AccordionContent>
                    Yes. Send your name or design on WhatsApp to get started.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
}
