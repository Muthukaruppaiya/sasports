"use client";

import { brands } from "@/data/categories";

export function BrandsStrip() {
  const row = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-sky/15 bg-white py-8">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.28em] text-navy/40">
        Brands We Stock
      </p>
      <div className="relative">
        <div className="marquee-track flex w-max gap-4">
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="rounded-full border border-sky/20 bg-ice px-5 py-2.5 font-display text-sm tracking-[0.14em] text-navy sm:text-base"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
