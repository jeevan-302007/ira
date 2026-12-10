"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { CartItemData, CartSummary, ProductListItem } from "@/types";
import { calculateProductPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_CHARGE } from "@/lib/constants";

interface CartContextType extends CartSummary {
  addItem: (item: {
    product: ProductListItem;
    variantId?: string | null;
    quantity?: number;
    selectedWeight?: number | null;
    selectedRingSize?: string | null;
  }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "ira_silver_cart_v1";

const EMPTY_CART: CartItemData[] = [];
let memoryCart: CartItemData[] = EMPTY_CART;
let isInitialized = false;
let listeners: Array<() => void> = [];

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function loadInitialCart(): CartItemData[] {
  if (typeof window === "undefined") return EMPTY_CART;
  if (!isInitialized) {
    isInitialized = true;
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        memoryCart = JSON.parse(stored);
      }
    } catch {
      memoryCart = EMPTY_CART;
    }
  }
  return memoryCart;
}

const cartStore = {
  subscribe(listener: () => void) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot() {
    return loadInitialCart();
  },
  getServerSnapshot() {
    return EMPTY_CART;
  },
  set(items: CartItemData[]) {
    memoryCart = items;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.error("Failed to persist cart", e);
      }
    }
    emitChange();
  },
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );

  const addItem = ({
    product,
    variantId = null,
    quantity = 1,
    selectedWeight = null,
    selectedRingSize = null,
  }: {
    product: ProductListItem;
    variantId?: string | null;
    quantity?: number;
    selectedWeight?: number | null;
    selectedRingSize?: string | null;
  }) => {
    const prev = memoryCart;
    const existingIdx = prev.findIndex(
      (i) =>
        i.productId === product.id &&
        i.selectedRingSize === (selectedRingSize || null) &&
        i.selectedWeight === (selectedWeight || null) &&
        i.variantId === (variantId || null)
    );

    if (existingIdx > -1) {
      const next = [...prev];
      next[existingIdx] = {
        ...next[existingIdx],
        quantity: next[existingIdx].quantity + quantity,
      };
      cartStore.set(next);
      return;
    }

    const newItem: CartItemData = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      productId: product.id,
      variantId,
      quantity,
      selectedWeight: selectedWeight || product.minWeight,
      selectedRingSize,
      product,
      variant: null,
    };

    cartStore.set([...prev, newItem]);
  };

  const removeItem = (id: string) => {
    cartStore.set(memoryCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    cartStore.set(
      memoryCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    cartStore.set([]);
  };

  const totals = useMemo(() => {
    let subtotal = 0;
    let gstAmount = 0;
    let itemCount = 0;

    for (const item of items) {
      itemCount += item.quantity;
      const weight = item.selectedWeight || item.product.minWeight || 5;
      const breakdown = calculateProductPrice({
        weightInGrams: weight,
        silverRatePerGram: item.product.basePricePerGram,
        makingChargeType: item.product.makingChargeType,
        makingChargeValue: item.product.makingChargeValue,
      });

      subtotal += (breakdown.silverValue + breakdown.makingCharge) * item.quantity;
      gstAmount += breakdown.totalGst * item.quantity;
    }

    const calculatedTotalWithoutShipping = subtotal + gstAmount;
    const shippingCharge =
      calculatedTotalWithoutShipping >= FREE_SHIPPING_THRESHOLD || calculatedTotalWithoutShipping === 0
        ? 0
        : STANDARD_SHIPPING_CHARGE;

    const totalAmount = calculatedTotalWithoutShipping + shippingCharge;

    return {
      subtotal: Math.round(subtotal),
      gstAmount: Math.round(gstAmount),
      shippingCharge,
      totalAmount: Math.round(totalAmount),
      itemCount,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...totals,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
