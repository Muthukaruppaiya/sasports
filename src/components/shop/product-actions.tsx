"use client";

import { ShoppingBag, Bolt } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  onAddToCart: () => void;
  buyHref: string;
  layout?: "card" | "detail";
  className?: string;
};

/**
 * Match-day jersey-panel CTAs — angled cuts, strike hover, sports-poster energy.
 */
export function ProductActions({
  onAddToCart,
  buyHref,
  layout = "card",
  className,
}: Props) {
  const isDetail = layout === "detail";

  if (isDetail) {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onAddToCart}
            className="group relative flex min-h-[56px] items-center justify-center gap-2 overflow-hidden border-[3px] border-navy bg-white text-navy shadow-[5px_5px_0_0_#4DB8E8] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#4DB8E8] active:translate-y-0 active:shadow-[3px_3px_0_0_#4DB8E8]"
          >
            <span className="absolute inset-y-0 left-0 w-2 bg-sky" />
            <ShoppingBag className="relative h-5 w-5 transition group-hover:-rotate-12" />
            <span className="relative font-display text-lg tracking-[0.16em]">
              ADD TO BAG
            </span>
          </button>

          <a
            href={buyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[56px] items-center justify-center gap-2 overflow-hidden border-[3px] border-navy bg-gradient-to-br from-sky via-sky-dark to-navy text-white shadow-[5px_5px_0_0_#FF8A1F] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#FF8A1F] active:translate-y-0 active:shadow-[3px_3px_0_0_#FF8A1F]"
          >
            <span className="pointer-events-none absolute inset-0 athletic-stripes-light opacity-40" />
            <span className="pointer-events-none absolute -left-6 top-0 h-full w-10 -skew-x-[20deg] bg-white/25 transition duration-700 group-hover:translate-x-[320%]" />
            <Bolt className="relative h-5 w-5 fill-bat-orange text-bat-orange" />
            <span className="relative font-display text-lg tracking-[0.18em]">
              BUY NOW
            </span>
          </a>
        </div>
      </div>
    );
  }

  // Card: diagonal split action rail
  return (
    <div className={cn("relative", className)}>
      <div className="relative grid min-h-[52px] grid-cols-2 overflow-hidden border-[2.5px] border-navy bg-navy shadow-[4px_4px_0_0_rgba(77,184,232,0.55)]">
        <button
          type="button"
          onClick={onAddToCart}
          className="group relative z-10 flex items-center justify-center gap-1.5 bg-white text-navy transition hover:bg-ice"
          style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
          }}
        >
          <ShoppingBag className="h-3.5 w-3.5 transition group-hover:-rotate-12 sm:h-4 sm:w-4" />
          <span className="font-display text-[11px] tracking-[0.12em] sm:text-xs">
            ADD TO BAG
          </span>
        </button>

        <a
          href={buyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative z-10 -ml-3 flex items-center justify-center gap-1.5 bg-gradient-to-r from-sky-dark to-navy text-white transition hover:brightness-110"
          style={{
            clipPath: "polygon(14px 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <span className="pointer-events-none absolute inset-0 athletic-stripes-light opacity-25" />
          <span className="pointer-events-none absolute -left-4 top-0 h-full w-8 -skew-x-[18deg] bg-white/20 transition duration-500 group-hover:translate-x-[200%]" />
          <Bolt className="relative h-3.5 w-3.5 fill-bat-orange text-bat-orange sm:h-4 sm:w-4" />
          <span className="relative font-display text-[11px] tracking-[0.14em] sm:text-xs">
            BUY NOW
          </span>
        </a>
      </div>
    </div>
  );
}
