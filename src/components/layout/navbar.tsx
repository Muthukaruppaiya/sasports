"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, MessageCircle } from "lucide-react";
import { LogoWordmark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "@/components/cart/cart-provider";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  ...categories
    .filter((c) => c.showInNav && ["bats", "pads", "gloves", "shoes", "jerseys"].includes(c.slug))
    .map((c) => ({
      href: c.href,
      label: c.shortName,
    })),
  { href: "/engraving", label: "Engraving" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky/15 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="SA Sports home">
          <LogoWordmark dark />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navLinks.slice(0, 8).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors",
                pathname === link.href
                  ? "bg-sky/15 text-sky-dark"
                  : "text-navy/70 hover:bg-sky/10 hover:text-navy"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="whatsapp"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a
              href={whatsappLink("Hi SA Sports! I'd like to place an order.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
            aria-label={`Open cart${itemCount ? `, ${itemCount} items` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ball-red px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-white text-navy">
              <SheetHeader>
                <SheetTitle className="text-navy">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-3 text-sm font-bold uppercase tracking-wider transition-colors",
                      pathname === link.href
                        ? "bg-sky/15 text-sky-dark"
                        : "text-navy/75 hover:bg-sky/10 hover:text-navy"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-3 text-sm font-bold text-white"
                  onClick={() => setOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
