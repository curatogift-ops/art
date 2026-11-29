"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/types";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  addItem: (item: CartItem) => void;
  removeItem: (paintingId: string, variantId: string) => void;
  updateQuantity: (
    paintingId: string,
    variantId: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  discountCode: string;
  setDiscountCode: (code: string) => void;
  discountApplied: boolean;
  applyDiscount: (code: string) => { ok: boolean; message: string };
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "painting-store-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          items: CartItem[];
          discountCode?: string;
          discountApplied?: boolean;
        };
        setItems(parsed.items ?? []);
        setDiscountCode(parsed.discountCode ?? "");
        setDiscountApplied(parsed.discountApplied ?? false);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ items, discountCode, discountApplied }),
    );
  }, [items, discountCode, discountApplied, hydrated]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.paintingId === item.paintingId && i.variantId === item.variantId,
      );
      if (existing) {
        return prev.map((i) =>
          i.paintingId === item.paintingId && i.variantId === item.variantId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i,
        );
      }
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((paintingId: string, variantId: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.paintingId === paintingId && i.variantId === variantId),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (paintingId: string, variantId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(paintingId, variantId);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.paintingId === paintingId && i.variantId === variantId
            ? { ...i, quantity }
            : i,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setDiscountCode("");
    setDiscountApplied(false);
  }, []);

  const applyDiscount = useCallback((code: string) => {
    const trimmed = code.trim();
    if (!trimmed) {
      setDiscountApplied(false);
      return { ok: false, message: "[Enter a discount code]" };
    }
    if (trimmed.toUpperCase() === "GALLERY") {
      setDiscountCode(trimmed);
      setDiscountApplied(true);
      return { ok: true, message: "[Discount applied]" };
    }
    setDiscountApplied(false);
    return { ok: false, message: "[Invalid discount code]" };
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      discountCode,
      setDiscountCode,
      discountApplied,
      applyDiscount,
    }),
    [
      items,
      itemCount,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      discountCode,
      discountApplied,
      applyDiscount,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
