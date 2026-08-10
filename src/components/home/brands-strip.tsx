"use client";

import { motion } from "framer-motion";
import { brands } from "@/data/categories";

export function BrandsStrip() {
  const row = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-sky/15 bg-white py-8 sm:py-10">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.28em] text-navy/40">
        Brands We Stock
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />
        <motion.div
          className="marquee-track flex w-max gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="rounded-full border border-sky/20 bg-ice px-5 py-2.5 font-display text-sm tracking-[0.14em] text-navy sm:text-base"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
