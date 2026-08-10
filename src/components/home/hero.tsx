"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/ui/video-player";
import { siteConfig } from "@/data/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  return (
    <section
      ref={ref}
      className="relative min-h-[88vh] overflow-hidden bg-navy text-white"
    >
      <motion.div className="absolute inset-0" style={{ y: videoY }}>
        <VideoPlayer
          src={siteConfig.media.heroVideo}
          className="h-full min-h-[100vh] w-full scale-110"
        />
      </motion.div>

      <motion.div
        className="relative mx-auto grid min-h-[88vh] max-w-[1440px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <motion.p
            className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-sky-light"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            {siteConfig.brand.tagline}
          </motion.p>

          <h1 className="font-display text-5xl leading-[0.92] tracking-wide sm:text-6xl md:text-7xl lg:text-8xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
            >
              SA SPORTS
            </motion.span>
            <motion.span
              className="mt-2 block text-sky-light"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55 }}
            >
              English Willow Specialists
            </motion.span>
          </h1>

          <motion.p
            className="mt-5 max-w-lg text-base text-white/80 sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.5 }}
          >
            Premium cricket bats, pads, gloves and footwear — with custom
            engraving, team jerseys, and worldwide shipping.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="gold">
                <Link href="/shop">
                  <ShoppingBag className="h-4 w-4" />
                  Shop Now
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden w-full max-w-md lg:block"
        >
          <motion.div
            className="absolute inset-8 rounded-full bg-sky/40 blur-3xl"
            animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative rounded-[2rem] border border-white/20 bg-white/10 p-8 backdrop-blur-md"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/brand/logo.png"
              alt="SA Sports"
              width={380}
              height={380}
              priority
              className="mx-auto h-auto w-full max-w-[300px] object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#collections"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60"
        aria-label="Scroll to collections"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1 },
          y: { delay: 1, duration: 1.6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
