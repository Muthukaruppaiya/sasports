"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getHomeCategories } from "@/data/categories";
import { RevealHeading, staggerContainer, staggerItem } from "@/components/motion/reveal";

export function CategoryTiles() {
  const tiles = getHomeCategories();

  return (
    <section id="collections" className="bg-ice py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <RevealHeading title="Shop by Category" className="mb-0" />
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/shop"
              className="hidden text-sm font-bold uppercase tracking-wider text-sky-dark transition hover:text-navy sm:inline-flex"
            >
              View all →
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {tiles.map((cat) => (
            <motion.div key={cat.id} variants={staggerItem}>
              <Link
                href={cat.href}
                className="group relative block overflow-hidden rounded-2xl shadow-card ring-1 ring-sky/10"
              >
                <div className="relative aspect-[3/4] sm:aspect-[4/5]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width:768px) 50vw, 16vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent transition duration-500 group-hover:from-navy/95" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-lg tracking-wider text-white sm:text-xl">
                        {cat.shortName}
                      </p>
                      <span className="flex h-8 w-8 shrink-0 translate-y-2 items-center justify-center rounded-full bg-sky text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
