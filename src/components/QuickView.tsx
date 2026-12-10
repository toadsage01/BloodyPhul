"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/config";
import { GARDENS, type Garden } from "@/lib/gardens";
import FlowerGlyph from "./FlowerGlyph";

/** Photo quick-view — the real bouquet behind the 3D one. */
export default function QuickView({
  g,
  onClose,
}: {
  g: Garden;
  onClose: () => void;
}) {
  const cart = useCart();
  const price = cart.priceOf(g.id);
  const active = cart.items.some((i) => i.gardenId === g.id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-ink/45 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${g.name} photo`}
    >
      <div
        className="grid w-full max-w-3xl overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-2xl sm:grid-cols-[0.95fr_1.05fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-cream">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={g.photo}
            alt={`A hand-tied bouquet of ${g.name.toLowerCase()} made from soft chenille fibre`}
            className="block aspect-[4/5] w-full object-cover sm:aspect-auto sm:h-full"
          />
          <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[9px] font-semibold tracking-[0.16em] text-muted uppercase">
            The real thing
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="font-deva text-[26px] leading-none" style={{ color: g.colors.petal }}>
            {g.hindi}
          </p>
          <h2 className="mt-1 font-display text-[34px] font-bold leading-none text-ink">
            {g.name}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">{g.note}</p>
          <p className="mt-3 text-[12px] leading-relaxed text-muted">
            Bent by hand from recycled plastic fibre. Wrapped in cream tissue with
            a red ribbon, tied the way markets wrap things that matter.
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <p className="font-display text-[20px] font-bold text-ink">{inr(price)}</p>
            <button
              onClick={() => {
                cart.add(g.id, 1);
                onClose();
              }}
              disabled={active}
              className="rounded-full bg-ink px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase transition-transform hover:-rotate-1 disabled:opacity-50"
            >
              {active ? "In the basket" : "Add the bouquet"}
            </button>
          </div>
          <p className="mt-3 text-[9px] tracking-[0.12em] text-muted">
            * Product imagery is a studio sample; the real piece is hand-bent, so
            colours vary a little.
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-paper text-[11px] text-muted uppercase hover:text-crimson"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
