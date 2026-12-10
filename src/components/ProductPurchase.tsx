"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { inr, SHIPPING } from "@/lib/config";
import type { Product } from "@/lib/products";
import { useVoice } from "./VoiceProvider";

/** Variant picker + quantity + add-to-basket on the product page. */
export default function ProductPurchase({ p }: { p: Product }) {
  const cart = useCart();
  const { t } = useVoice();
  const [variantId, setVariantId] = useState(p.variants[0].id);
  const [qty, setQty] = useState(1);

  const variant = p.variants.find((v) => v.id === variantId) ?? p.variants[0];

  return (
    <div className="mt-6 border-t-2 border-ink pt-5">
      <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-inksoft">
        CHOOSE THE CUT — कौन सा
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {p.variants.map((v) => (
          <button
            key={v.id}
            onClick={() => setVariantId(v.id)}
            aria-pressed={variantId === v.id}
            className={`border px-3 py-2 text-left transition-colors ${
              variantId === v.id
                ? "border-ink bg-ink text-paper"
                : "border-ink/45 bg-cream text-ink hover:border-ink"
            }`}
          >
            <span className="block font-mono text-[10.5px] font-bold tracking-[0.12em]">
              {v.label.toUpperCase()}
            </span>
            <span
              className={`block font-mono text-[9px] tracking-[0.08em] ${
                variantId === v.id ? "text-paper/70" : "text-inksoft"
              }`}
            >
              {inr(v.price)}
              {v.note ? ` — ${v.note}` : ""}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <div className="flex items-center border-2 border-ink">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 font-mono text-base text-ink hover:bg-ink hover:text-paper"
            aria-label="decrease quantity"
          >
            −
          </button>
          <span className="min-w-[36px] text-center font-mono text-[12px] text-ink">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="px-3 py-2 font-mono text-base text-ink hover:bg-ink hover:text-paper"
            aria-label="increase quantity"
          >
            +
          </button>
        </div>
        <button
          onClick={() => cart.add(p.slug, variant.id, qty)}
          className="stamp-border bg-ink px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
        >
          {t("cart.add")} — {inr(variant.price * qty)}
        </button>
      </div>

      <p className="mt-3 font-mono text-[9px] leading-[1.7] tracking-[0.1em] text-inksoft">
        {SHIPPING.note}
      </p>
    </div>
  );
}
