"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GARDENS } from "./gardens";
import { inr } from "./config";
import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";

export type CartItem = { gardenId: string; qty: number };

type ToastMsg = { id: number; title: string; detail: string };

type CartValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (gardenId: string, qty?: number) => void;
  setQty: (gardenId: string, qty: number) => void;
  remove: (gardenId: string) => void;
  clear: () => void;
  priceOf: (gardenId: string) => number;
  open: boolean;
  setOpen: (v: boolean) => void;
  toast: ToastMsg | null;
  notify: (title: string, detail: string) => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "bloodyphul.cart.v2";

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i) => i && typeof i.gardenId === "string" && typeof i.qty === "number" && i.qty > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({
  children,
  prices,
  activeMap,
}: {
  children: ReactNode;
  prices: Record<string, number>;
  activeMap: Record<string, boolean>;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setItems(readCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* private mode */
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const notify = useCallback((title: string, detail: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), title, detail });
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const add = useCallback(
    (gardenId: string, qty = 1) => {
      if (activeMap[gardenId] === false) {
        notify("This one is resting", "She will bend it again soon — pick another bloom.");
        return;
      }
      setItems((prev) => {
        const found = prev.find((i) => i.gardenId === gardenId);
        if (found) return prev.map((i) => (i.gardenId === gardenId ? { ...i, qty: Math.min(20, i.qty + qty) } : i));
        return [...prev, { gardenId, qty }];
      });
      const g = GARDENS.find((x) => x.id === gardenId);
      if (g) notify("Added to the basket", `${g.name} bouquet · ${inr(prices[g.id] ?? g.price)}`);
    },
    [notify, prices, activeMap],
  );

  const setQty = useCallback((gardenId: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (i.gardenId === gardenId ? { ...i, qty: Math.max(1, Math.min(20, qty)) } : i)),
    );
  }, []);

  const remove = useCallback((gardenId: string) => {
    setItems((prev) => prev.filter((i) => i.gardenId !== gardenId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const subtotal = items.reduce((sum, i) => {
    const g = GARDENS.find((x) => x.id === i.gardenId);
    if (!g) return sum;
    return sum + (prices[g.id] ?? g.price) * i.qty;
  }, 0);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const shipping = count === 0 ? 0 : subtotal >= 999 ? 0 : 99;

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        subtotal,
        shipping,
        total: subtotal + shipping,
        add,
        setQty,
        remove,
        clear,
        priceOf: (id: string) => {
          const g = GARDENS.find((x) => x.id === id);
          return g ? prices[g.id] ?? g.price : 0;
        },
        open,
        setOpen,
        toast,
        notify,
      }}
    >
      {children}
      <CartDrawer />
      <CartToast />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
