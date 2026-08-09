"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "./cart-provider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ui/product-placeholder";
import { cartWhatsAppMessage, whatsappLink } from "@/lib/whatsapp";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } =
    useCart();

  const checkoutHref = whatsappLink(
    cartWhatsAppMessage(
      items.map((i) => ({
        name: i.product.name,
        quantity: i.quantity,
        size: i.size,
      }))
    )
  );

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="bg-white">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-navy">
            <ShoppingBag className="h-5 w-5 text-sky-dark" />
            Your Kit Bag
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-hidden">
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
              <p className="text-muted">Your bag is empty.</p>
              <Button asChild onClick={closeCart}>
                <Link href="/shop">Shop Range</Link>
              </Button>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-4 overflow-y-auto py-4">
                {items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.size ?? ""}`}
                    className="flex gap-3 border-b border-sky/15 pb-4"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-sky/15">
                      <ProductImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold uppercase tracking-wider text-sky-dark">
                        {item.product.brand}
                      </p>
                      <p className="truncate font-semibold text-navy">
                        {item.product.name}
                      </p>
                      {item.size && (
                        <p className="text-xs text-muted">Size: {item.size}</p>
                      )}
                      <p className="mt-1 text-xs font-medium text-ball-red">
                        Price on request
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          className="rounded-full border border-sky/20 p-1 hover:bg-sky/10"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1,
                              item.size
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="rounded-full border border-sky/20 p-1 hover:bg-sky/10"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              item.size
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="ml-auto p-1 text-muted hover:text-ball-red"
                          onClick={() =>
                            removeItem(item.product.id, item.size)
                          }
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-sky/15 pt-4">
                <a
                  href={checkoutHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden border-[3px] border-navy bg-gradient-to-r from-sky via-sky-dark to-navy text-white shadow-[4px_4px_0_0_#FF8A1F] transition hover:brightness-110"
                >
                  <span className="pointer-events-none absolute inset-0 athletic-stripes-light opacity-30" />
                  <span className="relative font-display text-lg tracking-[0.16em]">
                    BUY NOW
                  </span>
                </a>
                <Button asChild variant="whatsapp" size="lg" className="w-full rounded-none font-display tracking-[0.12em]">
                  <a
                    href={checkoutHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WHATSAPP CHECKOUT
                  </a>
                </Button>
                <Button variant="ghost" className="w-full" onClick={clearCart}>
                  Clear bag
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
