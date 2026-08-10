"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { ProductImage } from "@/components/ui/product-placeholder";
import { ProductActions } from "@/components/shop/product-actions";
import { useCart } from "@/components/cart/cart-provider";
import { useCheckout } from "@/components/checkout/checkout-provider";
import { formatINR, getUnitPrice } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const { startCheckout } = useCheckout();
  const href = `/shop/${product.category}/${product.slug}`;

  const onBuyNow = () => {
    startCheckout([{ product, quantity: 1 }], { clearCartOnSuccess: false });
    router.push("/checkout");
  };

  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-navy/10 transition hover:ring-sky/40"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
    >
      <Link href={href} className="relative block overflow-hidden">
        <ProductImage src={product.image} alt={product.name} />
        <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          {product.brand}
        </span>
      </Link>

      <div className="flex flex-1 flex-col border-t border-navy/10 p-4">
        <Link href={href} className="flex-1">
          <h3 className="line-clamp-2 font-display text-lg leading-tight tracking-wide text-navy transition group-hover:text-sky-dark sm:text-xl">
            {product.name}
          </h3>
          <p className="mt-2 text-sm font-bold text-navy">
            {formatINR(getUnitPrice(product))}
          </p>
        </Link>

        <div className="mt-4">
          <ProductActions
            onAddToCart={() => addItem(product)}
            onBuyNow={onBuyNow}
            layout="card"
          />
        </div>
      </div>
    </motion.article>
  );
}
