"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/ui/video-player";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/data/site";

export function VideoPromo() {
  return (
    <section className="bg-navy py-10 sm:py-14">
      <Reveal className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <VideoPlayer
            src={siteConfig.media.promoVideo}
            className="min-h-[280px] sm:min-h-[380px]"
          />
        </motion.div>
        <div className="flex flex-col justify-center bg-gradient-to-br from-navy via-navy-mid to-sky-dark px-8 py-12 text-white sm:px-12">
          <h2 className="font-display text-4xl tracking-wide md:text-5xl">
            Find Your Perfect Bat
          </h2>
          <p className="mt-4 max-w-md text-white/75">
            From English willow to custom engraving — explore the SA Sports
            range and order online with secure checkout.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="gold">
                <Link href="/shop/bats">Shop Bats</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="outline">
                <Link href="/shop">Browse All</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
