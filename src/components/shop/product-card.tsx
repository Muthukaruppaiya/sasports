"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductImage } from "@/components/ui/product-placeholder";
import { ProductActions } from "@/components/shop/product-actions";
import { useCart } from "@/components/cart/cart-provider";
import {
  productWhatsAppMessage,
  whatsappLink,
} from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const href = `/shop/${product.category}/${product.slug}`;
  const buyNow = whatsappLink(productWhatsAppMessage(product.name));

  return (
    <motion.article
      className="group flex flex-col overflow-hidden bg-white shadow-card ring-1 ring-navy/10 transition hover:ring-sky/40"
      style={{
        clipPath:
          "polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)",
      }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
    >
      <Link href={href} className="relative block overflow-hidden">
        <ProductImage src={product.image} alt={product.name} />
        <span className="absolute left-0 top-4 bg-navy px-3 py-1.5 font-display text-xs tracking-[0.14em] text-sky-light shadow-[3px_3px_0_0_rgba(77,184,232,0.7)]">
          {product.brand}
        </span>
        {product.featured && (
          <span className="absolute right-0 top-4 bg-bat-orange px-3 py-1.5 font-display text-xs tracking-[0.14em] text-white shadow-[3px_3px_0_0_rgba(13,43,92,0.35)]">
            HOT DROP
          </span>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/25 to-transparent opacity-0 transition group-hover:opacity-100" />
      </Link>

      <div className="flex flex-1 flex-col border-t-2 border-navy/10 p-4">
        <Link href={href} className="flex-1">
          <h3 className="line-clamp-2 font-display text-lg leading-tight tracking-wide text-navy transition group-hover:text-sky-dark sm:text-xl">
            {product.name}
          </h3>
          <div className="mt-3 inline-flex items-center gap-2">
            <span className="price-ticket bg-ball-red px-2.5 py-1 font-display text-[11px] tracking-[0.12em] text-white">
              PRICE ON REQUEST
            </span>
          </div>
        </Link>

        <div className="mt-4">
          <ProductActions
            onAddToCart={() => addItem(product)}
            buyHref={buyNow}
            layout="card"
          />
        </div>
      </div>
    </motion.article>
  );
}
