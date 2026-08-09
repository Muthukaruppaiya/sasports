"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getHomeCategories } from "@/data/categories";

export function CategoryTiles() {
  const tiles = getHomeCategories();

  return (
    <section className="bg-ice py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-dark">
              Collections
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-navy md:text-5xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm font-bold uppercase tracking-wider text-sky-dark hover:text-navy sm:inline-flex"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {tiles.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
            >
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
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-lg tracking-wider text-white sm:text-xl">
                          {cat.shortName}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-white/70 sm:text-xs">
                          {cat.description}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky text-white opacity-0 transition group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
