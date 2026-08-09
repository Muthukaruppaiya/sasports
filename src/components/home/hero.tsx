"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/ui/video-player";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-navy text-white">
      <div className="absolute inset-0">
        <VideoPlayer
          src={siteConfig.media.heroVideo}
          className="h-full min-h-[88vh] w-full"
        />
      </div>

      <div className="relative mx-auto grid min-h-[88vh] max-w-[1440px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ball-red" />
            {siteConfig.brand.tagline}
          </div>

          <h1 className="font-display text-5xl leading-[0.92] tracking-wide sm:text-6xl md:text-7xl lg:text-8xl">
            RANGE OF
            <span className="block text-sky-light">CRICKET</span>
          </h1>

          <p className="mt-5 max-w-lg text-base text-white/80 sm:text-lg">
            English Willow Specialists · Worldwide Shipping · Trusted by
            Cricketers
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="gold">
              <Link href="/shop">
                <ShoppingBag className="h-4 w-4" />
                Shop Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappLink("Hi SA Sports! I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy on WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[
              { n: "7+", l: "Brands" },
              { n: "WW", l: "Shipping" },
              { n: "24/7", l: "WhatsApp" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 text-center backdrop-blur"
              >
                <div className="font-display text-2xl text-sky-light">{s.n}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/65">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative mx-auto hidden w-full max-w-md lg:block"
        >
          <div className="absolute inset-8 rounded-full bg-sky/40 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-glow backdrop-blur-md">
            <Image
              src="/brand/logo.png"
              alt="SA Sports"
              width={380}
              height={380}
              priority
              className="mx-auto h-auto w-full max-w-[320px] object-contain drop-shadow-2xl"
            />
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-light">
              <Play className="h-3.5 w-3.5" />
              Live store energy
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
