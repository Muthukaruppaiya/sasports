"use client";

import { motion } from "framer-motion";
import {
  RevealHeading,
  staggerContainer,
  staggerItem,
} from "@/components/motion/reveal";

export function Testimonials() {
  const items = [
    {
      quote: "English willow that actually feels match-ready.",
      name: "Club Batter",
      detail: "Chennai",
    },
    {
      quote: "Quick ordering and the bat arrived in perfect condition.",
      name: "Weekend League",
      detail: "Worldwide buyer",
    },
    {
      quote: "Custom engraving made the gift unforgettable.",
      name: "Gift Order",
      detail: "Kids kit",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice to-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <RevealHeading title="What Customers Say" />
        <motion.div
          className="grid gap-4 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {items.map((item) => (
            <motion.blockquote
              key={item.quote}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-sky/15 bg-white p-6 shadow-soft"
            >
              <p className="text-sm leading-relaxed text-muted">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <p className="font-semibold text-navy">{item.name}</p>
                <p className="text-xs text-sky-dark">{item.detail}</p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
