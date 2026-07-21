"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AddToCartInput, CartItem } from "@/types/cart";

const STORAGE_KEY = "emergence-cart";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  ready: boolean;
  addItem: (input: AddToCartInput) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function itemKey(productId: string, size: string) {
  return `${productId}::${size}`;
}

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CartItem).productId === "string" &&
        typeof (item as CartItem).size === "string" &&
        typeof (item as CartItem).quantity === "number",
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readStoredCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((input: AddToCartInput) => {
    const quantity = Math.max(1, input.quantity ?? 1);
    setItems((current) => {
      const key = itemKey(input.productId, input.size);
      const existing = current.find(
        (item) => itemKey(item.productId, item.size) === key,
      );

      if (existing) {
        return current.map((item) =>
          itemKey(item.productId, item.size) === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...current,
        {
          productId: input.productId,
          slug: input.slug,
          name: input.name,
          price: input.price,
          image: input.image,
          size: input.size,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    const key = itemKey(productId, size);
    setItems((current) =>
      current.filter((item) => itemKey(item.productId, item.size) !== key),
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      const key = itemKey(productId, size);
      if (quantity <= 0) {
        setItems((current) =>
          current.filter((item) => itemKey(item.productId, item.size) !== key),
        );
        return;
      }

      setItems((current) =>
        current.map((item) =>
          itemKey(item.productId, item.size) === key
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return {
      items,
      itemCount,
      subtotal,
      ready,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [items, ready, addItem, removeItem, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
