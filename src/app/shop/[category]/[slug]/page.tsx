import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shop/product-detail";
import { getCategory } from "@/data/categories";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";

type Props = { params: { category: string; slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({
    category: p.category,
    slug: p.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== params.category) {
    notFound();
  }

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);

  return (
    <div className="bg-offwhite">
      <ProductDetail
        product={product}
        related={related}
        categoryName={category?.name ?? product.category}
      />
    </div>
  );
}
