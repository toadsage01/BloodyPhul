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
import { SHIPPING, inr } from "./config";
import { bySlug } from "./products";
import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";

export type CartItem = { slug: string; variantId: string; qty: number };

type ToastMsg = { id: number; title: string; detail: string };

type CartValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (slug: string, variantId: string, qty?: number) => void;
  setQty: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  toast: ToastMsg | null;
  notify: (title: string, detail: string) => void;
};

const CartContext = createContext<CartValue | null>(null);

const STORAGE_KEY = "bloodyphul.cart.v1";
const VOICE_KEY = "bloodyphul.cart.voice";

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i) =>
        i &&
        typeof i.slug === "string" &&
        typeof i.variantId === "string" &&
        typeof i.qty === "number" &&
        i.qty > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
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
      /* private mode: cart lives in memory */
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const notify = useCallback((title: string, detail: string) => {
    if (timer.current) clearTimeout(timer.current);
    const msg = { id: Date.now(), title, detail };
    setToast(msg);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (slug: string, variantId: string, qty = 1) => {
      setItems((prev) => {
        const found = prev.find((i) => i.slug === slug && i.variantId === variantId);
        if (found) {
          return prev.map((i) =>
            i === found ? { ...i, qty: Math.min(99, i.qty + qty) } : i,
          );
        }
        return [...prev, { slug, variantId, qty }];
      });
      const p = bySlug(slug);
      const v = p?.variants.find((x) => x.id === variantId);
      if (p && v) {
        notify("Added to the basket", `${p.name} — ${v.label} · ${inr(v.price)}`);
      }
    },
    [notify],
  );

  const setQty = useCallback((slug: string, variantId: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.slug === slug && i.variantId === variantId
          ? { ...i, qty: Math.max(1, Math.min(99, qty)) }
          : i,
      ),
    );
  }, []);

  const remove = useCallback((slug: string, variantId: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.slug === slug && i.variantId === variantId)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const subtotal = items.reduce((sum, i) => {
    const p = bySlug(i.slug);
    const v = p?.variants.find((x) => x.id === i.variantId);
    return sum + (v ? v.price * i.qty : 0);
  }, 0);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const shipping = count === 0 ? 0 : subtotal >= SHIPPING.freeOver ? 0 : SHIPPING.flat;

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
