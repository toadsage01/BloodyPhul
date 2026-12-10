"use client";

import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/config";
import FlowerGlyph from "./FlowerGlyph";

/** The basket ribbon: pinned to the right edge, price always visible. */
export default function CartFloater() {
  const { count, total, setOpen } = useCart();
  if (!count) return null;
  return (
    <button
      className="cart-floater"
      onClick={() => setOpen(true)}
      aria-label={`Open basket — ${count} items, ${inr(total)}`}
    >
      <span className="ribbon" aria-hidden="true" />
      <FlowerGlyph type="sunflower" size={24} />
      <span className="label">basket</span>
      <span className="font-display text-[15px] font-bold text-ink">{inr(total)}</span>
      <span className="grid h-[20px] min-w-[20px] place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-paper">
        {count}
      </span>
    </button>
  );
}
