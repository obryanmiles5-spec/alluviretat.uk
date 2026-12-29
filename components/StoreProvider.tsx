'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { CartItem, CustomKit, Product, Variant } from '@/lib/types';

interface StoreContextValue {
  cartOpen: boolean;
  setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cartItems: CartItem[];
  customKits: CustomKit[];
  totalCartCount: number;
  addToCart: (product: Product, variant: Variant, quantity: number) => void;
  directAddToCart: (product: Product) => void;
  addKitToCart: (kitName: string, items: { product: Product; variant: Variant }[], totalPrice: number) => void;
  updateQuantity: (productSlug: string, variantId: string, delta: number) => void;
  removeItem: (productSlug: string, variantId: string) => void;
  removeKit: (kitId: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'alluvi_retat_cart_v1';
const KITS_STORAGE_KEY = 'alluvi_retat_kits_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customKits, setCustomKits] = useState<CustomKit[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate cart safely on client mount to prevent SSR mismatch
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedKits = localStorage.getItem(KITS_STORAGE_KEY);
      if (savedCart) setCartItems(JSON.parse(savedCart));
      if (savedKits) setCustomKits(JSON.parse(savedKits));
    } catch {
      // Ignore storage parsing issues
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore quota errors
    }
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KITS_STORAGE_KEY, JSON.stringify(customKits));
    } catch {
      // Ignore quota errors
    }
  }, [customKits, hydrated]);

  const addToCart = useCallback((product: Product, variant: Variant, quantity: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.slug === product.slug && item.selectedVariant.id === variant.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, selectedVariant: variant, quantity }];
    });
  }, []);

  const directAddToCart = useCallback(
    (product: Product) => {
      const defaultVariant: Variant =
        product.variants && product.variants.length > 0
          ? product.variants[0]
          : { id: `v-${product.slug}-default`, mg: product.mg, price: product.price };
      addToCart(product, defaultVariant, 1);
      setCartOpen(true);
    },
    [addToCart]
  );

  const addKitToCart = useCallback(
    (kitName: string, items: { product: Product; variant: Variant }[], totalPrice: number) => {
      const newKit: CustomKit = {
        id: `kit-${Date.now()}`,
        name: kitName,
        items,
        totalPrice,
      };
      setCustomKits((prev) => [...prev, newKit]);
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((productSlug: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.slug === productSlug && item.selectedVariant.id === variantId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  }, []);

  const removeItem = useCallback((productSlug: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.slug === productSlug && item.selectedVariant.id === variantId)
      )
    );
  }, []);

  const removeKit = useCallback((kitId: string) => {
    setCustomKits((prev) => prev.filter((k) => k.id !== kitId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setCustomKits([]);
  }, []);

  const totalCartCount = useMemo(() => {
    const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    return itemsCount + customKits.length;
  }, [cartItems, customKits]);

  const value = useMemo(
    () => ({
      cartOpen,
      setCartOpen,
      cartItems,
      customKits,
      totalCartCount,
      addToCart,
      directAddToCart,
      addKitToCart,
      updateQuantity,
      removeItem,
      removeKit,
      clearCart,
    }),
    [
      cartOpen,
      cartItems,
      customKits,
      totalCartCount,
      addToCart,
      directAddToCart,
      addKitToCart,
      updateQuantity,
      removeItem,
      removeKit,
      clearCart,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
