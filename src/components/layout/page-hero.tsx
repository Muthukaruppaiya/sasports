import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
  align?: "left" | "center";
};

/** Consistent top banner for inner pages */
export function PageHero({
  title,
  subtitle,
  eyebrow,
  className,
  align = "left",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy text-white",
        className
      )}
    >
      <div className="absolute inset-0 athletic-stripes opacity-25" />
      <div className="absolute -right-16 top-0 h-56 w-56 rounded-full bg-sky/25 blur-3xl" />
      <div
        className={cn(
          "relative mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8",
          align === "center" && "text-center"
        )}
      >
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-light">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={cn(
            "font-display text-4xl tracking-wide sm:text-5xl md:text-6xl",
            eyebrow ? "mt-3" : ""
          )}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className={cn(
              "mt-4 max-w-2xl text-sm text-white/75 sm:text-base",
              align === "center" && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8",
        narrow ? "max-w-[1100px]" : "max-w-[1440px]",
        className
      )}
    >
      {children}
    </div>
  );
}
