import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

/** Real SA Sports circular badge from brand assets */
export function Logo({ className, size = 64, priority = false }: LogoProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt="SA Sports logo"
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 object-contain drop-shadow-sm", className)}
    />
  );
}

export function LogoWordmark({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5 sm:gap-3", className)}>
      <Logo size={48} priority />
      <div className="leading-none">
        <div
          className={cn(
            "font-display text-xl tracking-wider sm:text-2xl",
            dark ? "text-navy" : "text-white"
          )}
        >
          SA SPORTS
        </div>
        <div
          className={cn(
            "mt-1 text-[10px] font-semibold uppercase tracking-[0.22em]",
            dark ? "text-sky-dark" : "text-sky-light"
          )}
        >
          Range of Cricket
        </div>
      </div>
    </div>
  );
}
