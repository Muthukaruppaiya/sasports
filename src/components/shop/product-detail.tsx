"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductImage } from "@/components/ui/product-placeholder";
import { ProductCard } from "@/components/shop/product-card";
import { ProductActions } from "@/components/shop/product-actions";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import {
  productWhatsAppMessage,
  whatsappLink,
} from "@/lib/whatsapp";

type Props = {
  product: Product;
  related: Product[];
  categoryName: string;
};

export function ProductDetail({ product, related, categoryName }: Props) {
  const { addItem } = useCart();
  const [size, setSize] = React.useState(product.sizes?.[0] ?? "");
  const [activeThumb, setActiveThumb] = React.useState(0);

  const gallery = product.gallery?.length
    ? product.gallery
    : [product.image, product.image, product.image];

  const buyNowHref = whatsappLink(
    productWhatsAppMessage(
      size ? `${product.name} (Size: ${size})` : product.name
    )
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/shop" className="hover:text-sky-dark">
              Shop
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link
              href={`/shop/${product.category}`}
              className="hover:text-sky-dark"
            >
              {categoryName}
            </Link>
          </li>
          <li>/</li>
          <li className="text-navy">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <motion.div
            key={activeThumb}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            className="overflow-hidden rounded-3xl shadow-card ring-1 ring-sky/15"
          >
            <ProductImage
              src={gallery[activeThumb]}
              alt={`${product.name} view ${activeThumb + 1}`}
              aspect="square"
              priority
              className="min-h-[320px] sm:min-h-[460px]"
            />
          </motion.div>
          <div className="mt-3 flex gap-2">
            {gallery.map((src, t) => (
              <button
                key={`${src}-${t}`}
                type="button"
                onClick={() => setActiveThumb(t)}
                className={`h-20 w-20 overflow-hidden rounded-xl ring-2 transition ${
                  activeThumb === t ? "ring-sky" : "ring-transparent"
                }`}
                aria-label={`View image ${t + 1}`}
              >
                <ProductImage
                  src={src}
                  alt={`${product.name} thumbnail ${t + 1}`}
                  className="h-full w-full"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-dark">
            {product.brand}
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-wide text-navy md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 inline-flex price-ticket bg-ball-red px-3 py-1.5 font-display text-sm tracking-[0.12em] text-white">
            PRICE ON REQUEST
          </p>
          <p className="mt-6 text-muted">{product.description}</p>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-8">
              <label className="text-sm font-semibold text-navy">
                Size / Variant
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`border-2 px-4 py-2 font-display text-sm tracking-wider transition ${
                      size === s
                        ? "border-navy bg-navy text-white shadow-[3px_3px_0_0_#4DB8E8]"
                        : "border-navy/20 bg-white text-navy hover:border-sky"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <ProductActions
              layout="detail"
              onAddToCart={() => addItem(product, size || undefined)}
              buyHref={buyNowHref}
            />
          </div>

          <Button asChild size="lg" variant="whatsapp" className="mt-3 w-full rounded-none font-display tracking-[0.14em]">
            <a href={buyNowHref} target="_blank" rel="noopener noreferrer">
              WHATSAPP ORDER
            </a>
          </Button>

          <ul className="mt-8 space-y-2 border-2 border-navy/10 bg-ice p-4 text-sm text-muted">
            <li>✓ English Willow specialists</li>
            <li>✓ Worldwide shipping available</li>
            <li>✓ Instant order confirmation on WhatsApp</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl tracking-wide text-navy">
            You may also like
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
