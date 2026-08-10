import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { PageHero, PageSection } from "@/components/layout/page-hero";
import {
  getAllActiveProducts,
  getAllBrandsFromProducts,
} from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse the full SA Sports cricket range — bats, pads, gloves, shoes and more.",
};

export default function ShopPage() {
  const list = getAllActiveProducts();
  const brands = getAllBrandsFromProducts();
  const subCategories = Array.from(
    new Set(list.map((p) => p.subCategory).filter(Boolean) as string[])
  ).sort();

  return (
    <div className="bg-ice">
      <PageHero
        title="Shop"
        subtitle="Browse bats, pads, gloves, shoes and more from leading cricket brands."
      />
      <PageSection>
        <ShopCatalog
          products={list}
          brands={brands}
          subCategories={subCategories}
          title="All Products"
          hideTitle
        />
      </PageSection>
    </div>
  );
}
