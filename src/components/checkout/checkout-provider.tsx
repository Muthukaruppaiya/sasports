"use client";

import * as React from "react";
import type { CartItem } from "@/components/cart/cart-provider";
import {
  buildOrder,
  CHECKOUT_DRAFT_KEY,
  loadLastOrder,
  saveLastOrder,
  type CheckoutLine,
  type PaymentMethod,
  type PlacedOrder,
  type ShippingAddress,
} from "@/lib/orders";

type CheckoutDraft = {
  items: CheckoutLine[];
  clearCartOnSuccess: boolean;
  shipping: ShippingAddress | null;
  paymentMethod: PaymentMethod | null;
};

type CheckoutContextValue = {
  items: CheckoutLine[];
  shipping: ShippingAddress | null;
  paymentMethod: PaymentMethod | null;
  lastOrder: PlacedOrder | null;
  clearCartOnSuccess: boolean;
  startCheckout: (
    items: CartItem[],
    options?: { clearCartOnSuccess?: boolean }
  ) => void;
  updateCheckoutItem: (productId: string, quantity: number, size?: string) => void;
  removeCheckoutItem: (productId: string, size?: string) => void;
  setShipping: (shipping: ShippingAddress) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  placeOrder: (method: PaymentMethod) => PlacedOrder | null;
  setLastOrder: (order: PlacedOrder | null) => void;
  clearCheckout: () => void;
};

const CheckoutContext = React.createContext<CheckoutContextValue | null>(null);

function lineKey(productId: string, size?: string) {
  return `${productId}::${size ?? ""}`;
}

function persistDraft(draft: CheckoutDraft) {
  try {
    sessionStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

function readDraft(): CheckoutDraft | null {
  try {
    const raw = sessionStorage.getItem(CHECKOUT_DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CheckoutDraft;
  } catch {
    return null;
  }
}

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CheckoutLine[]>([]);
  const [shipping, setShippingState] = React.useState<ShippingAddress | null>(
    null
  );
  const [paymentMethod, setPaymentMethodState] =
    React.useState<PaymentMethod | null>(null);
  const [clearCartOnSuccess, setClearCartOnSuccess] = React.useState(true);
  const [lastOrder, setLastOrderState] = React.useState<PlacedOrder | null>(
    null
  );
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const draft = readDraft();
    if (draft?.items?.length) {
      setItems(draft.items);
      setShippingState(draft.shipping);
      setPaymentMethodState(draft.paymentMethod);
      setClearCartOnSuccess(draft.clearCartOnSuccess ?? true);
    }
    setLastOrderState(loadLastOrder());
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    if (items.length === 0) {
      try {
        sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
      } catch {
        // ignore
      }
      return;
    }
    persistDraft({
      items,
      shipping,
      paymentMethod,
      clearCartOnSuccess,
    });
  }, [items, shipping, paymentMethod, clearCartOnSuccess, hydrated]);

  const startCheckout = React.useCallback(
    (next: CartItem[], options?: { clearCartOnSuccess?: boolean }) => {
      const normalized = next
        .filter((i) => i.quantity > 0)
        .map((i) => ({
          product: i.product,
          quantity: i.quantity,
          size: i.size,
        }));
      setItems(normalized);
      setClearCartOnSuccess(options?.clearCartOnSuccess ?? true);
      setPaymentMethodState(null);
    },
    []
  );

  const updateCheckoutItem = React.useCallback(
    (productId: string, quantity: number, size?: string) => {
      setItems((prev) => {
        if (quantity <= 0) {
          return prev.filter(
            (i) => lineKey(i.product.id, i.size) !== lineKey(productId, size)
          );
        }
        return prev.map((i) =>
          lineKey(i.product.id, i.size) === lineKey(productId, size)
            ? { ...i, quantity }
            : i
        );
      });
    },
    []
  );

  const removeCheckoutItem = React.useCallback(
    (productId: string, size?: string) => {
      setItems((prev) =>
        prev.filter(
          (i) => lineKey(i.product.id, i.size) !== lineKey(productId, size)
        )
      );
    },
    []
  );

  const setShipping = React.useCallback((next: ShippingAddress) => {
    setShippingState(next);
  }, []);

  const setPaymentMethod = React.useCallback((method: PaymentMethod) => {
    setPaymentMethodState(method);
  }, []);

  const clearCheckout = React.useCallback(() => {
    setItems([]);
    setShippingState(null);
    setPaymentMethodState(null);
    try {
      sessionStorage.removeItem(CHECKOUT_DRAFT_KEY);
    } catch {
      // ignore
    }
  }, []);

  const setLastOrder = React.useCallback((order: PlacedOrder | null) => {
    setLastOrderState(order);
    if (order) saveLastOrder(order);
  }, []);

  const placeOrder = React.useCallback(
    (method: PaymentMethod) => {
      if (!shipping || items.length === 0) return null;
      const order = buildOrder({
        items,
        shipping,
        paymentMethod: method,
      });
      setPaymentMethodState(method);
      setLastOrder(order);
      clearCheckout();
      return order;
    },
    [shipping, items, setLastOrder, clearCheckout]
  );

  const value: CheckoutContextValue = {
    items,
    shipping,
    paymentMethod,
    lastOrder,
    clearCartOnSuccess,
    startCheckout,
    updateCheckoutItem,
    removeCheckoutItem,
    setShipping,
    setPaymentMethod,
    placeOrder,
    setLastOrder,
    clearCheckout,
  };

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = React.useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout must be used within CheckoutProvider");
  return ctx;
}
