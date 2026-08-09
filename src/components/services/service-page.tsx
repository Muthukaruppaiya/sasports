"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductImage, ProductPlaceholder } from "@/components/ui/product-placeholder";
import { whatsappLink } from "@/lib/whatsapp";

type Step = { title: string; copy: string };

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: Step[];
  ctaMessage: string;
  galleryLabel: string;
  galleryImages?: string[];
};

export function ServicePage({
  eyebrow,
  title,
  subtitle,
  steps,
  ctaMessage,
  galleryLabel,
  galleryImages = [],
}: Props) {
  return (
    <div className="bg-ice">
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 athletic-stripes opacity-30" />
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-sky/30 blur-3xl" />
        <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-light">
              {eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-wide md:text-7xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-white/70">{subtitle}</p>
            <Button asChild size="lg" variant="whatsapp" className="mt-8">
              <a
                href={whatsappLink(ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start on WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl tracking-wide text-navy md:text-4xl">
          How it works
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-sky/15 bg-white p-6 shadow-soft"
            >
              <span className="font-display text-4xl text-sky">{i + 1}</span>
              <h3 className="mt-3 font-display text-xl tracking-wide text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-sky/15 bg-white py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl tracking-wide text-navy">
            Gallery
          </h2>
          <p className="mt-2 text-sm text-muted">
            Sample gallery — real job photos can be managed from admin later.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(galleryImages.length
              ? galleryImages
              : [null, null, null]
            ).map((src, n) =>
              src ? (
                <ProductImage
                  key={src}
                  src={src}
                  alt={`${galleryLabel} ${n + 1}`}
                  aspect="wide"
                  className="rounded-2xl shadow-card ring-1 ring-sky/10"
                />
              ) : (
                <ProductPlaceholder
                  key={n}
                  label={`${galleryLabel} ${n + 1}`}
                  aspect="wide"
                  className="rounded-2xl"
                />
              )
            )}
          </div>
          <div className="mt-10">
            <Button asChild size="lg" variant="whatsapp">
              <a
                href={whatsappLink(ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Order via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
