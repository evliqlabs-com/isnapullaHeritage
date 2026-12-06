"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type CurrencyCode = "LKR" | "USD" | "GBP" | "EUR" | "AED" | "SAR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromLkr: number;
  decimals: number;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: "LKR", symbol: "Rs.", label: "Sri Lankan Rupee", rateFromLkr: 1, decimals: 0 },
  { code: "USD", symbol: "$", label: "US Dollar", rateFromLkr: 0.0034, decimals: 2 },
  { code: "GBP", symbol: "£", label: "British Pound", rateFromLkr: 0.00265, decimals: 2 },
  { code: "EUR", symbol: "€", label: "Euro", rateFromLkr: 0.00315, decimals: 2 },
  { code: "AED", symbol: "AED", label: "UAE Dirham", rateFromLkr: 0.0125, decimals: 2 },
  { code: "SAR", symbol: "SAR", label: "Saudi Riyal", rateFromLkr: 0.0127, decimals: 2 },
];

export interface CartItem {
  key: string;
  name: string;
  variantLabel?: string;
  image?: string;
  price: number; // Base price in LKR
  quantity: number;
}

interface OrderContextValue {
  items: CartItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (lkrAmount: number) => string;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("LKR");
  const [rates, setRates] = useState<Record<CurrencyCode, number>>({
    LKR: 1,
    USD: 0.0034,
    GBP: 0.00265,
    EUR: 0.00315,
    AED: 0.0125,
    SAR: 0.0127,
  });

  // Optionally refresh reference FX rates from LKR silently on mount
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://open.er-api.com/v6/latest/LKR", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || data.result !== "success" || !data.rates) return;
        const r = data.rates;
        setRates((prev) => ({
          LKR: 1,
          USD: typeof r.USD === "number" ? r.USD : prev.USD,
          GBP: typeof r.GBP === "number" ? r.GBP : prev.GBP,
          EUR: typeof r.EUR === "number" ? r.EUR : prev.EUR,
          AED: typeof r.AED === "number" ? r.AED : prev.AED,
          SAR: typeof r.SAR === "number" ? r.SAR : prev.SAR,
        }));
      })
      .catch(() => {
        // Keep built-in reference rates if offline
      });
    return () => controller.abort();
  }, []);

  const addItem = (incoming: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.key === incoming.key);
      if (existing) {
        return prev.map((i) =>
          i.key === incoming.key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
  };

  const updateQty = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const formatPrice = (lkrAmount: number) => {
    const cfg = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
    if (cfg.code === "LKR") {
      return `Rs. ${Math.round(lkrAmount).toLocaleString()}`;
    }
    const converted = lkrAmount * rates[cfg.code];
    const formatted = converted.toLocaleString(undefined, {
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals,
    });
    const space = cfg.symbol.length > 1 ? " " : "";
    return `${cfg.symbol}${space}${formatted}`;
  };

  return (
    <OrderContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
        currency,
        setCurrency,
        formatPrice,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within OrderProvider");
  }
  return ctx;
}
