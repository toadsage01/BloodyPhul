"use client";

import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/config";

export default function AddButton({
  id,
  price,
  active,
  label = "Add",
}: {
  id: string;
  price: number;
  active: boolean;
  label?: string;
}) {
  const cart = useCart();
  return (
    <button
      onClick={() => cart.add(id, 1)}
      disabled={!active}
      className="rounded-full border border-ink bg-ink px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] text-paper uppercase transition-transform hover:-rotate-1 disabled:opacity-40"
    >
      {active ? `${label} · ${inr(price)}` : "Resting"}
    </button>
  );
}
