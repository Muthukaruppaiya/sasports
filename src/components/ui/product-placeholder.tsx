import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductImage({
  src,
  alt,
  className,
  aspect = "square",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: "square" | "portrait" | "wide";
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden product-stage",
        aspect === "square" && "aspect-square",
        aspect === "portrait" && "aspect-[3/4]",
        aspect === "wide" && "aspect-[16/10]",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        className="object-contain p-3 transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}

/** Fallback stage when no image path is provided */
export function ProductPlaceholder({
  label,
  className,
  aspect = "square",
}: {
  label: string;
  className?: string;
  aspect?: "square" | "portrait" | "wide";
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden product-stage",
        aspect === "square" && "aspect-square",
        aspect === "portrait" && "aspect-[3/4]",
        aspect === "wide" && "aspect-[16/10]",
        className
      )}
      role="img"
      aria-label={`${label} product image placeholder`}
    >
      <span className="relative z-10 max-w-[80%] text-center font-display text-lg uppercase tracking-[0.12em] text-navy/70 sm:text-xl">
        {label}
      </span>
    </div>
  );
}
