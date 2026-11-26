"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import {
  BagWeight,
  GrindOption,
  PRODUCTS,
} from "@/data/products";

export interface CartItemData {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  weight: BagWeight;
  price: number;
  grind: GrindOption;
  quantity: number;
  accentColor: string;
}

interface StoredCartEntry {
  productId: string;
  weight: BagWeight;
  grind: GrindOption;
  quantity: number;
}

interface CartContextValue {
  items: CartItemData[];
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (params: {
    productId: string;
    weight: BagWeight;
    grind: GrindOption;
    quantity?: number;
    openCartDrawer?: boolean;
  }) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateVariant: (
    oldKey: string,
    newWeight: BagWeight,
    newGrind: GrindOption
  ) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "groundstate_cart_v1";
const FREE_SHIPPING_THRESHOLD = 60;
const STANDARD_SHIPPING = 9.5;

const CartContext = createContext<CartContextValue | null>(null);

function makeKey(productId: string, weight: BagWeight, grind: GrindOption): string {
  return `${productId}__${weight}__${grind}`;
}

function resolveCartItem(entry: StoredCartEntry): CartItemData | null {
  const product = PRODUCTS.find((p) => p.id === entry.productId);
  if (!product) return null;
  const variant =
    product.variants.find((v) => v.weight === entry.weight) ??
    product.variants[0];
  if (!variant) return null;
  return {
    key: makeKey(product.id, variant.weight, entry.grind),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    weight: variant.weight,
    price: variant.price,
    grind: entry.grind,
    quantity: Math.max(1, Math.min(99, entry.quantity)),
    accentColor: product.accentColor,
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItemData[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Hydrate cart from localStorage (product IDs, variants, quantities only)
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as StoredCartEntry[];
          if (Array.isArray(parsed)) {
            const resolved = parsed
              .map(resolveCartItem)
              .filter((item): item is CartItemData => item !== null);
            setItems(resolved);
          }
        }
      } catch {
        // Ignore malformed storage
      } finally {
        setIsHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Persist cart to localStorage on change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const minimal: StoredCartEntry[] = items.map((item) => ({
        productId: item.productId,
        weight: item.weight,
        grind: item.grind,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    ({
      productId,
      weight,
      grind,
      quantity = 1,
      openCartDrawer = true,
    }: {
      productId: string;
      weight: BagWeight;
      grind: GrindOption;
      quantity?: number;
      openCartDrawer?: boolean;
    }) => {
      const resolved = resolveCartItem({
        productId,
        weight,
        grind,
        quantity,
      });
      if (!resolved) return;

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === resolved.key);
        if (existingIndex > -1) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(99, next[existingIndex].quantity + quantity),
          };
          return next;
        }
        return [...prev, resolved];
      });

      if (openCartDrawer) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) }
          : item
      )
    );
  }, []);

  const updateVariant = useCallback(
    (oldKey: string, newWeight: BagWeight, newGrind: GrindOption) => {
      setItems((prev) => {
        const current = prev.find((i) => i.key === oldKey);
        if (!current) return prev;
        const resolved = resolveCartItem({
          productId: current.productId,
          weight: newWeight,
          grind: newGrind,
          quantity: current.quantity,
        });
        if (!resolved) return prev;

        const withoutOld = prev.filter((i) => i.key !== oldKey);
        const duplicateIndex = withoutOld.findIndex(
          (i) => i.key === resolved.key
        );
        if (duplicateIndex > -1) {
          withoutOld[duplicateIndex] = {
            ...withoutOld[duplicateIndex],
            quantity: Math.min(
              99,
              withoutOld[duplicateIndex].quantity + resolved.quantity
            ),
          };
          return withoutOld;
        }
        // Keep roughly the same position
        const oldIndex = prev.findIndex((i) => i.key === oldKey);
        const result = [...withoutOld];
        result.splice(oldIndex, 0, resolved);
        return result;
      });
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  }, [items.length, subtotal]);

  const total = subtotal + deliveryFee;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateVariant,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQuantity,
      updateVariant,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
