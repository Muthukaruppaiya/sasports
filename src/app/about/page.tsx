import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description:
    "SA Sports — English Willow Specialists stocking premium cricket gear with worldwide shipping.",
};

export default function AboutPage() {
  return (
    <div className="bg-ice">
      <section className="relative overflow-hidden bg-navy py-16 text-white">
        <div className="absolute inset-0 athletic-stripes opacity-30" />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-light">
            Our Story
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-wide md:text-7xl">
            About SA Sports
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-muted">
            SA Sports is a cricket specialty retailer known as English Willow
            Specialists, stocking bats, pads, gloves, shoes and accessories from
            brands including MRF, New Balance, Adidas, SG, SS, DSC and
            Gray-Nicolls.
          </p>
          <p className="mt-4 text-muted">
            Beyond retail, we offer custom laser-engraved bats and team jerseys,
            with worldwide shipping and WhatsApp ordering.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-sky/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-dark">
              English Willow Specialists
            </span>
            <span className="rounded-full bg-sky/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-dark">
              Worldwide Shipping
            </span>
            <span className="rounded-full bg-sky/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-dark">
              Trusted by Cricketers
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="whatsapp">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex max-w-sm items-center justify-center">
          <div className="absolute inset-6 rounded-full bg-sky/30 blur-2xl" />
          <Image
            src="/brand/logo.png"
            alt="SA Sports logo"
            width={360}
            height={360}
            className="relative hero-glow-ring rounded-full bg-white/70 p-3"
          />
        </div>
      </section>
    </div>
  );
}
