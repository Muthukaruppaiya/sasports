"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/shop/product-card";
import { Button } from "@/components/ui/button";
import { Reveal, RevealHeading } from "@/components/motion/reveal";

export function FeaturedCarousel({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.min(el.clientWidth * 0.8, 360),
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <RevealHeading
            eyebrow="Featured"
            title="Popular Picks"
            className="mb-0"
          />
          <Reveal delay={0.1} className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link href="/shop">View Shop</Link>
            </Button>
            <motion.button
              type="button"
              onClick={() => scroll(-1)}
              className="rounded-full border border-sky/25 p-2 text-navy hover:border-sky hover:bg-sky/10"
              aria-label="Scroll left"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scroll(1)}
              className="rounded-full border border-sky/25 p-2 text-navy hover:border-sky hover:bg-sky/10"
              aria-label="Scroll right"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </Reveal>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-thin"
        >
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              className="w-[240px] shrink-0 snap-start sm:w-[280px]"
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                delay: Math.min(i * 0.06, 0.36),
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
