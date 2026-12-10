"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { GARDENS } from "@/lib/gardens";
import { inr, SHIPPING } from "@/lib/config";
import FlowerGlyph from "./FlowerGlyph";

export default function CartDrawer() {
  const cart = useCart();

  useEffect(() => {
    if (!cart.open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cart.open, cart]);

  return (
    <div className={`fixed inset-0 z-[70] ${cart.open ? "" : "pointer-events-none"}`}>
      <div
        className={`cart-backdrop transition-opacity duration-300 ${
          cart.open ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => cart.setOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Basket"
        className={`cart-drawer ${cart.open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="font-display text-[20px] font-bold text-ink">
            Basket
            <span className="ml-2 font-mono text-[10px] tracking-[0.2em] text-muted">
              {cart.count} {cart.count === 1 ? "BOUQUET" : "BOUQUETS"}
            </span>
          </p>
          <button
            onClick={() => cart.setOpen(false)}
            className="text-[11px] font-semibold tracking-[0.2em] text-muted uppercase hover:text-crimson"
          >
            Close ✕
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <FlowerGlyph type="sunflower" size={54} />
            <p className="font-display text-2xl italic text-ink">Empty basket, empty life.</p>
            <p className="text-[13px] leading-relaxed text-muted">
              Fix that — pick a garden and add its bouquet.
            </p>
            <a
              href="/shop"
              onClick={() => cart.setOpen(false)}
              className="rounded-full border border-ink bg-ink px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase"
            >
              Browse the ten
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 py-3">
              {cart.items.map((i) => {
                const g = GARDENS.find((x) => x.id === i.gardenId);
                if (!g) return null;
                const unit = cart.priceOf(i.gardenId);
                return (
                  <li key={i.gardenId} className="cart-row">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.photo}
                      alt={g.name}
                      className="h-[74px] w-[62px] rounded-lg border border-line object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="font-display text-[16px] font-semibold leading-tight text-ink">
                        {g.name}
                      </p>
                      <p className="font-deva text-[12px] text-muted">{g.hindi} bouquet</p>
                      <div className="mt-auto flex items-center justify-between pt-1.5">
                        <div className="flex items-center rounded-full border border-ink/30">
                          <button
                            onClick={() => cart.setQty(i.gardenId, i.qty - 1)}
                            className="px-2.5 py-0.5 text-[13px] text-ink hover:bg-ink hover:text-paper"
                            aria-label="decrease quantity"
                          >
                            −
                          </button>
                          <span className="min-w-[24px] text-center font-mono text-[11px] text-ink">
                            {i.qty}
                          </span>
                          <button
                            onClick={() => cart.setQty(i.gardenId, i.qty + 1)}
                            className="px-2.5 py-0.5 text-[13px] text-ink hover:bg-ink hover:text-paper"
                            aria-label="increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-mono text-[12px] font-semibold text-ink">
                          {inr(unit * i.qty)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => cart.remove(i.gardenId)}
                      aria-label={`Remove ${g.name}`}
                      className="self-start text-[10px] tracking-[0.14em] text-muted uppercase hover:text-crimson"
                    >
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-line bg-cream/60 px-6 py-4">
              <dl className="space-y-1.5 font-mono text-[11px] tracking-[0.08em] text-muted">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="text-ink">{inr(cart.subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Delivery</dt>
                  <dd className="text-ink">
                    {cart.shipping === 0 ? "FREE" : inr(cart.shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-[12px] font-semibold text-ink">
                  <dt>Total</dt>
                  <dd>{inr(cart.total)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-[9.5px] leading-[1.6] tracking-[0.06em] text-muted">
                {cart.shipping > 0 && cart.subtotal < SHIPPING.freeOver
                  ? `Add ${inr(SHIPPING.freeOver - cart.subtotal)} more for free delivery. `
                  : "Delivery free. "}
                Every order is confirmed on WhatsApp before you pay.
              </p>
              <a
                href="/checkout"
                onClick={() => cart.setOpen(false)}
                className="mt-4 block rounded-full bg-ink px-5 py-3 text-center text-[11px] font-semibold tracking-[0.16em] text-paper uppercase transition-colors hover:bg-crimson"
              >
                Send order on WhatsApp →
              </a>
              <button
                onClick={() => cart.clear()}
                className="mt-3 w-full text-center text-[9px] tracking-[0.16em] text-muted uppercase hover:text-crimson"
              >
                Empty the basket
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
