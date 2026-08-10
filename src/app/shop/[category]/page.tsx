import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { PageSection } from "@/components/layout/page-hero";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

type Props = { params: { category: string } };

export function generateStaticParams() {
  return categories
    .filter((c) => c.slug !== "jerseys" && c.slug !== "engraving")
    .map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const category = getCategory(params.category);
  if (!category) return { title: "Shop" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default function CategoryPage({ params }: Props) {
  const category = getCategory(params.category);
  if (
    !category ||
    category.slug === "jerseys" ||
    category.slug === "engraving"
  ) {
    notFound();
  }

  const items = getProductsByCategory(params.category);
  const brands = Array.from(new Set(items.map((p) => p.brand))).sort();
  const subCategories = Array.from(
    new Set(items.map((p) => p.subCategory).filter(Boolean) as string[])
  ).sort();

  return (
    <div className="bg-ice">
      <div className="relative h-48 overflow-hidden sm:h-56 md:h-64">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl tracking-wide text-white md:text-5xl">
              {category.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/80">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      <PageSection>
        <ShopCatalog
          products={items}
          brands={brands}
          subCategories={subCategories}
          title={category.name}
          hideTitle
        />
      </PageSection>
    </div>
  );
}
