"use client";

import { ShoppingBag, Bolt } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  onAddToCart: () => void;
  onBuyNow: () => void;
  layout?: "card" | "detail";
  className?: string;
};

export function ProductActions({
  onAddToCart,
  onBuyNow,
  layout = "card",
  className,
}: Props) {
  const isDetail = layout === "detail";

  if (isDetail) {
    return (
      <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
        <button
          type="button"
          onClick={onAddToCart}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-navy bg-white font-display text-lg tracking-[0.14em] text-navy transition hover:bg-ice"
        >
          <ShoppingBag className="h-5 w-5" />
          ADD TO BAG
        </button>
        <button
          type="button"
          onClick={onBuyNow}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-navy font-display text-lg tracking-[0.14em] text-white transition hover:bg-navy-mid"
        >
          <Bolt className="h-5 w-5 fill-bat-orange text-bat-orange" />
          BUY NOW
        </button>
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 gap-2", className)}>
      <button
        type="button"
        onClick={onAddToCart}
        className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-full border border-navy/20 bg-white text-navy transition hover:bg-ice"
      >
        <ShoppingBag className="h-3.5 w-3.5" />
        <span className="font-display text-[11px] tracking-[0.1em] sm:text-xs">
          ADD
        </span>
      </button>
      <button
        type="button"
        onClick={onBuyNow}
        className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-full bg-navy text-white transition hover:bg-navy-mid"
      >
        <Bolt className="h-3.5 w-3.5 fill-bat-orange text-bat-orange" />
        <span className="font-display text-[11px] tracking-[0.1em] sm:text-xs">
          BUY
        </span>
      </button>
    </div>
  );
}
