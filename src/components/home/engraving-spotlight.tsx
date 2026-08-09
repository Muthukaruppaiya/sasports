"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-placeholder";

export function EngravingSpotlight() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl shadow-card ring-1 ring-sky/15"
        >
          <ProductImage
            src="/images/categories/engraving.png"
            alt="Custom bat engraving"
            aspect="wide"
            className="min-h-[280px] sm:min-h-[360px]"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ball-red">
            Signature Service
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-wide text-navy md:text-5xl">
            Custom Engraving & Team Kits
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Laser-engrave your willow or print the whole squad. Send the design
            on WhatsApp — we handle the rest.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/engraving">Engraving</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/jerseys">Team Jerseys</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
