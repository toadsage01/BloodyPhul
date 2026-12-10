"use client";

import { useCart } from "@/lib/cart-context";
import { Flower } from "./Flower";

export default function CartToast() {
  const { toast } = useCart();
  return (
    <div
      className={`fixed bottom-5 left-1/2 z-[80] w-[min(92vw,420px)] -translate-x-1/2 transition-all duration-300 ${
        toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-live="polite"
    >
      <div className="flex items-center gap-3 border-2 border-ink bg-paper px-4 py-3 shadow-[6px_7px_0_rgba(36,30,22,0.28)]">
        <Flower className="h-7 w-7 shrink-0 text-sunflower" />
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-riso">
            {toast?.title}
          </p>
          <p className="truncate font-serif text-[13.5px] italic text-ink">{toast?.detail}</p>
        </div>
        <span className="font-fraunces text-lg text-leaf" aria-hidden="true">
          ✿
        </span>
      </div>
    </div>
  );
}
