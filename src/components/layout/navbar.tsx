"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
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
    .filter((c) =>
      c.showInNav && ["bats", "pads", "gloves", "shoes", "jerseys"].includes(c.slug)
    )
    .map((c) => ({
      href: c.href,
      label: c.shortName,
    })),
  { href: "/engraving", label: "Engraving" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12);
  });

  const desktopLinks = navLinks.slice(0, 8);

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color]",
        scrolled
          ? "border-sky/25 bg-white/95 shadow-[0_8px_30px_rgba(13,43,92,0.08)]"
          : "border-sky/15 bg-white/85 shadow-sm"
      )}
      animate={{
        height: scrolled ? 64 : 72,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="SA Sports home"
        >
          <LogoWordmark dark />
        </Link>

        <nav
          className="relative hidden items-center gap-0.5 xl:flex"
          aria-label="Primary"
        >
          {desktopLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors",
                  active
                    ? "text-sky-dark"
                    : "text-navy/70 hover:text-navy"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-sky/15"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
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
          </motion.div>

          <motion.button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
            aria-label={`Open cart${itemCount ? `, ${itemCount} items` : ""}`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 ? (
              <motion.span
                key={itemCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ball-red px-1 text-[10px] font-bold text-white"
              >
                {itemCount}
              </motion.span>
            ) : null}
          </motion.button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <motion.button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky xl:hidden"
                aria-label="Open menu"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
              >
                <Menu className="h-5 w-5" />
              </motion.button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-white text-navy">
              <SheetHeader>
                <SheetTitle className="text-navy">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-xl px-3 py-3 text-sm font-bold uppercase tracking-wider transition-colors",
                          active
                            ? "bg-sky/15 text-sky-dark"
                            : "text-navy/75 hover:bg-sky/10 hover:text-navy"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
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
    </motion.header>
  );
}
