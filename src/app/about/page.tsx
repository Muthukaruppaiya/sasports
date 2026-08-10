import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PageHero, PageSection } from "@/components/layout/page-hero";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description:
    "SA Sports — English Willow Specialists stocking premium cricket gear with worldwide shipping.",
};

export default function AboutPage() {
  return (
    <div className="bg-ice">
      <PageHero
        title="About SA Sports"
        subtitle="English Willow Specialists dedicated to quality cricket gear and personal service."
      />

      <PageSection>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-base leading-relaxed text-muted">
              SA Sports stocks bats, pads, gloves, shoes and accessories from
              trusted brands including MRF, New Balance, Adidas, SG, SS, DSC and
              Gray-Nicolls.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We also offer custom laser-engraved bats and team jerseys, with
              secure online checkout and worldwide shipping.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-sky/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-dark">
                English Willow Specialists
              </span>
              <span className="rounded-full bg-sky/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-dark">
                Worldwide Shipping
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/shop">Shop Now</Link>
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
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
              className="relative rounded-full bg-white p-4 shadow-soft"
            />
          </div>
        </div>
      </PageSection>
    </div>
  );
}
