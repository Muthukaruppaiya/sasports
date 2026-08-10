"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductImage } from "@/components/ui/product-placeholder";
import { ProductCard } from "@/components/shop/product-card";
import { ProductActions } from "@/components/shop/product-actions";
import { useCart } from "@/components/cart/cart-provider";
import { useCheckout } from "@/components/checkout/checkout-provider";
import { formatINR, getUnitPrice } from "@/lib/pricing";
import { PageSection } from "@/components/layout/page-hero";

type Props = {
  product: Product;
  related: Product[];
  categoryName: string;
};

export function ProductDetail({ product, related, categoryName }: Props) {
  const router = useRouter();
  const { addItem } = useCart();
  const { startCheckout } = useCheckout();
  const [size, setSize] = React.useState(product.sizes?.[0] ?? "");
  const [activeThumb, setActiveThumb] = React.useState(0);

  const gallery = product.gallery?.length
    ? product.gallery
    : [product.image, product.image, product.image];

  const onBuyNow = () => {
    startCheckout([{ product, quantity: 1, size: size || undefined }], {
      clearCartOnSuccess: false,
    });
    router.push("/checkout");
  };

  return (
    <div className="bg-ice">
      <PageSection>
        <nav className="mb-8 text-sm text-muted" aria-label="Breadcrumb">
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
              className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-sky/15"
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
            <p className="mt-4 text-2xl font-bold text-navy">
              {formatINR(getUnitPrice(product))}
            </p>
            <p className="mt-6 text-muted">{product.description}</p>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-8">
                <label className="text-sm font-semibold text-navy">Size</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${
                        size === s
                          ? "border-navy bg-navy text-white"
                          : "border-navy/15 bg-white text-navy hover:border-sky"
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
                onBuyNow={onBuyNow}
              />
            </div>

            <ul className="mt-8 space-y-2 rounded-2xl border border-sky/15 bg-white p-5 text-sm text-muted">
              <li>✓ Genuine brand stock</li>
              <li>✓ Worldwide shipping available</li>
              <li>✓ Secure online checkout</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-sky/15 pt-12">
            <h2 className="font-display text-3xl tracking-wide text-navy">
              Related Products
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </PageSection>
    </div>
  );
}
