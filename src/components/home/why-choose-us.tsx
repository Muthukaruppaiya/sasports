"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  Layers,
  CreditCard,
  Sparkles,
  Shirt,
  Trophy,
} from "lucide-react";
import {
  RevealHeading,
  staggerContainer,
  staggerItem,
} from "@/components/motion/reveal";

const items = [
  {
    icon: Trophy,
    title: "English Willow Specialists",
    copy: "Curated bats with feel, pickup, and match-day pedigree.",
  },
  {
    icon: Globe2,
    title: "Worldwide Shipping",
    copy: "From local nets to international deliveries.",
  },
  {
    icon: Layers,
    title: "Multi-Brand Selection",
    copy: "MRF, NB, Adidas, SG, SS, DSC, Gray-Nicolls and more.",
  },
  {
    icon: Sparkles,
    title: "Custom Engraving",
    copy: "Laser-engraved bats — make your mark permanent.",
  },
  {
    icon: Shirt,
    title: "Custom Jerseys",
    copy: "Team kits and printing ready for match day.",
  },
  {
    icon: CreditCard,
    title: "Secure Online Checkout",
    copy: "Order online with summary, payment, and confirmation.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="sky-mesh py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <RevealHeading title="Why Choose Us" />
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-2xl border border-sky/15 bg-white/90 p-6 shadow-soft backdrop-blur"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky/15 text-sky-dark">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl tracking-wide text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{item.copy}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
