"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-placeholder";
import { PageHero, PageSection } from "@/components/layout/page-hero";
import {
  Reveal,
  staggerContainer,
  staggerItem,
} from "@/components/motion/reveal";
import { whatsappLink } from "@/lib/whatsapp";

type Step = { title: string; copy: string };

type Props = {
  title: string;
  subtitle: string;
  steps: Step[];
  ctaMessage: string;
  galleryLabel: string;
  galleryImages?: string[];
};

export function ServicePage({
  title,
  subtitle,
  steps,
  ctaMessage,
  galleryLabel,
  galleryImages = [],
}: Props) {
  return (
    <div className="bg-ice">
      <PageHero title={title} subtitle={subtitle} />

      <PageSection>
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide text-navy md:text-4xl">
            How it works
          </h2>
        </Reveal>
        <motion.ol
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-sky/15 bg-white p-6 shadow-soft"
            >
              <span className="font-display text-4xl text-sky">{i + 1}</span>
              <h3 className="mt-3 font-display text-xl tracking-wide text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{step.copy}</p>
            </motion.li>
          ))}
        </motion.ol>
      </PageSection>

      {galleryImages.length > 0 ? (
        <section className="border-t border-sky/15 bg-white">
          <PageSection>
            <Reveal>
              <h2 className="font-display text-3xl tracking-wide text-navy">
                Gallery
              </h2>
            </Reveal>
            <motion.div
              className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
            >
              {galleryImages.map((src, n) => (
                <motion.div key={`${src}-${n}`} variants={staggerItem}>
                  <ProductImage
                    src={src}
                    alt={`${galleryLabel} ${n + 1}`}
                    aspect="wide"
                    className="rounded-2xl shadow-card ring-1 ring-sky/10"
                  />
                </motion.div>
              ))}
            </motion.div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="whatsapp">
                <a
                  href={whatsappLink(ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </PageSection>
        </section>
      ) : (
        <PageSection className="pt-0">
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="whatsapp">
              <a
                href={whatsappLink(ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </PageSection>
      )}
    </div>
  );
}
