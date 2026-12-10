"use client";

import { useCart } from "@/lib/cart-context";
import FlowerGlyph from "./FlowerGlyph";

export default function CartToast() {
  const { toast } = useCart();
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center transition-all duration-300 ${
        toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      aria-live="polite"
    >
      {toast && (
        <div className="toast">
          <FlowerGlyph type="sunflower" size={22} />
          <div>
            <p className="text-[9px] font-semibold tracking-[0.22em] text-sunflower uppercase">
              {toast.title}
            </p>
            <p className="text-[12px] text-paper">{toast.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}
