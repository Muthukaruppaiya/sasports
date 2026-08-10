"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-placeholder";
import { Reveal } from "@/components/motion/reveal";

export function EngravingSpotlight() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal x={-28} className="overflow-hidden rounded-3xl shadow-card ring-1 ring-sky/15">
          <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.6 }}>
            <ProductImage
              src="/images/categories/engraving.png"
              alt="Custom bat engraving"
              aspect="wide"
              className="min-h-[280px] sm:min-h-[360px]"
            />
          </motion.div>
        </Reveal>
        <Reveal x={28} delay={0.08}>
          <h2 className="font-display text-4xl tracking-wide text-navy md:text-5xl">
            Custom Engraving & Team Kits
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Laser-engrave your willow or print the whole squad. Share your
            design and we&apos;ll take care of the rest.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg">
                <Link href="/engraving">Engraving</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="outline">
                <Link href="/jerseys">Team Jerseys</Link>
              </Button>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
