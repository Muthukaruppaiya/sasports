import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import {
  getAllActiveProducts,
  getAllBrandsFromProducts,
} from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the full SA Sports cricket range — bats, pads, gloves, shoes and more.",
};

export default function ShopPage() {
  const list = getAllActiveProducts();
  const brands = getAllBrandsFromProducts();
  const subCategories = Array.from(
    new Set(list.map((p) => p.subCategory).filter(Boolean) as string[])
  ).sort();

  return (
    <div className="bg-ice py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <ShopCatalog
          products={list}
          brands={brands}
          subCategories={subCategories}
          title="Shop All"
        />
      </div>
    </div>
  );
}
