"use client";

import * as React from "react";
import { Filter } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Props = {
  products: Product[];
  brands: string[];
  subCategories: string[];
  title?: string;
  hideTitle?: boolean;
};

export function ShopCatalog({
  products,
  brands,
  subCategories,
  title = "All Gear",
  hideTitle = false,
}: Props) {
  const [brand, setBrand] = React.useState<string>("all");
  const [sub, setSub] = React.useState<string>("all");
  const [open, setOpen] = React.useState(false);

  const filtered = products.filter((p) => {
    const brandOk = brand === "all" || p.brand === brand;
    const subOk = sub === "all" || p.subCategory === sub;
    return brandOk && subOk;
  });

  const Filters = (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg tracking-wider text-navy">Brand</h3>
        <ul className="mt-3 space-y-1">
          <FilterOption
            active={brand === "all"}
            onClick={() => setBrand("all")}
            label="All brands"
          />
          {brands.map((b) => (
            <FilterOption
              key={b}
              active={brand === b}
              onClick={() => setBrand(b)}
              label={b}
            />
          ))}
        </ul>
      </div>
      {subCategories.length > 0 && (
        <div>
          <h3 className="font-display text-lg tracking-wider text-navy">
            Type
          </h3>
          <ul className="mt-3 space-y-1">
            <FilterOption
              active={sub === "all"}
              onClick={() => setSub("all")}
              label="All types"
            />
            {subCategories.map((s) => (
              <FilterOption
                key={s}
                active={sub === s}
                onClick={() => setSub(s)}
                label={s}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-4">
        {!hideTitle ? (
          <div>
            <h1 className="font-display text-4xl tracking-wide text-navy md:text-5xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {filtered.length} product{filtered.length === 1 ? "" : "s"}
            </p>
          </div>
        ) : (
          <p className="text-sm font-semibold text-muted">
            {filtered.length} product{filtered.length === 1 ? "" : "s"}
          </p>
        )}

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="lg:hidden">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-offwhite">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">{Filters}</div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{Filters}</aside>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full py-16 text-center text-muted">
              No products match these filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterOption({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "w-full rounded-md px-3 py-2 text-left text-sm transition",
          active
            ? "bg-sky font-semibold text-white"
            : "text-muted hover:bg-sky/10 hover:text-navy"
        )}
      >
        {label}
      </button>
    </li>
  );
}
