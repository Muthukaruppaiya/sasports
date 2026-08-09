import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-sky text-white hover:bg-sky-dark shadow-md shadow-sky/30",
        secondary:
          "bg-navy text-white hover:bg-navy-mid shadow-md shadow-navy/20",
        outline:
          "border-2 border-sky/40 bg-white/80 text-navy hover:border-sky hover:bg-sky/10",
        ghost: "bg-transparent text-navy hover:bg-sky/10",
        danger: "bg-ball-red text-white hover:bg-red-700",
        gold: "bg-bat-orange text-white hover:bg-orange-500 shadow-md shadow-orange-500/25",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-lg shadow-green-900/15",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 rounded-full px-3 text-xs",
        lg: "h-12 rounded-full px-8 text-base",
        xl: "h-14 rounded-full px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
