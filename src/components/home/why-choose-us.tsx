"use client";

import { motion } from "framer-motion";
import {
  Globe2,
  Layers,
  MessageCircle,
  Sparkles,
  Shirt,
  Trophy,
} from "lucide-react";

const items = [
  {
    icon: Trophy,
    title: "English Willow Specialists",
    copy: "Curated bats with feel, pickup, and match-day pedigree.",
  },
  {
    icon: Globe2,
    title: "Worldwide Shipping",
    copy: "From local nets to global deliveries — we ship.",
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
    icon: MessageCircle,
    title: "Easy WhatsApp Ordering",
    copy: "Skip the checkout maze. Message us and kit up fast.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="sky-mesh py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-dark">
            Trusted by Cricketers
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-wide text-navy md:text-5xl">
            Why Choose Us
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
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
        </div>
      </div>
    </section>
  );
}
