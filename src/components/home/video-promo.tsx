"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/ui/video-player";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function VideoPromo() {
  return (
    <section className="bg-navy py-4 sm:py-6">
      <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[2rem] lg:grid-cols-2">
        <VideoPlayer
          src={siteConfig.media.promoVideo}
          className="min-h-[280px] sm:min-h-[380px]"
        />
        <div className="flex flex-col justify-center bg-gradient-to-br from-navy via-navy-mid to-sky-dark px-8 py-12 text-white sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-light">
            Match Day Energy
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide md:text-5xl">
            The Bat Chooses You
          </h2>
          <p className="mt-4 max-w-md text-white/75">
            From English willow to custom engraving — kit up with SA Sports and
            order in one WhatsApp message.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="gold">
              <Link href="/shop/bats">Shop Bats</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappLink("Hi SA Sports! Show me latest stock.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
