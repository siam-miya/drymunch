"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "dry_munch_cart_v1";

const CartContext = createContext(null);

const normalizeImageSrc = (img) => {
  if (!img) return "";
  if (typeof img === "string") return img;
  if (typeof img === "object" && img.src) return img.src;
  return "";
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState("dhaka");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, isHydrated]);

  const addItem = useCallback((rawItem, options = {}) => {
    const { openDrawer = false } = options;
    if (!rawItem?.id || !rawItem?.title) return;

    const weight = rawItem.weight || "250g";
    const quantity = Math.max(1, Number(rawItem.quantity) || 1);
    const unitPrice = Number(rawItem.unitPrice ?? rawItem.price ?? 0);
    const imageSrc = normalizeImageSrc(rawItem.image);
    const lineKey = `${rawItem.id}__${weight}`;

    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.lineKey === lineKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          unitPrice: unitPrice || updated[existingIndex].unitPrice,
          image: imageSrc || updated[existingIndex].image,
        };
        return updated;
      }

      return [
        ...prev,
        {
          lineKey,
          id: rawItem.id,
          title: rawItem.title,
          weight,
          unitPrice,
          quantity,
          image: imageSrc,
          locationPill: rawItem.locationPill || "",
        },
      ];
    });

    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((lineKey, nextQty) => {
    const qty = Number(nextQty);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.lineKey === lineKey ? { ...item, quantity: qty } : item
      )
    );
  }, []);

  const removeItem = useCallback((lineKey) => {
    setItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Number(item.unitPrice || 0) * item.quantity,
        0
      ),
    [items]
  );

  const freeDeliveryThreshold = 1500;
  const baseDeliveryFee = deliveryZone === "dhaka" ? 80 : 120;
  const deliveryFee =
    items.length === 0 ? 0 : subtotal >= freeDeliveryThreshold ? 0 : baseDeliveryFee;
  const grandTotal = subtotal + deliveryFee;

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      isDrawerOpen,
      setIsDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      deliveryZone,
      setDeliveryZone,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalCount,
      subtotal,
      deliveryFee,
      freeDeliveryThreshold,
      grandTotal,
    }),
    [
      items,
      isHydrated,
      isDrawerOpen,
      deliveryZone,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalCount,
      subtotal,
      deliveryFee,
      grandTotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
};