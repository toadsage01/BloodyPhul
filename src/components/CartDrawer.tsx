"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { PRODUCTS } from "@/lib/products";
import { useVoice } from "@/components/VoiceProvider";
import { inr, SHIPPING } from "@/lib/config";
import { Flower } from "./Flower";

export default function CartDrawer() {
  const cart = useCart();
  const { t } = useVoice();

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
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${
          cart.open ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => cart.setOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Basket"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l-2 border-ink bg-paper transition-transform duration-300 ease-out sm:shadow-[-12px_0_40px_rgba(36,30,22,0.25)] ${
          cart.open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b-2 border-ink px-5 py-4">
          <p className="font-mono text-[11px] font-bold tracking-[0.28em] text-ink">
            {t("nav.basket")} — {cart.count} {cart.count === 1 ? "STEM" : "STEMS"}
          </p>
          <button
            onClick={() => cart.setOpen(false)}
            className="font-mono text-[11px] tracking-[0.2em] text-inksoft transition-colors hover:text-riso"
          >
            {t("cart.close")} ✕
          </button>
        </div>

        {/* body */}
        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <Flower className="h-16 w-16 text-sunflower" />
            <p className="font-fraunces text-2xl italic leading-tight text-ink">
              {t("cart.empty")}
            </p>
            <a
              href="/shop"
              onClick={() => cart.setOpen(false)}
              className="stamp-border bg-ink px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
            >
              {t("cart.continue")} →
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 py-4">
              {cart.items.map((i) => {
                const p = PRODUCTS.find((x) => x.slug === i.slug);
                const v = p?.variants.find((x) => x.id === i.variantId);
                if (!p || !v) return null;
                return (
                  <li
                    key={`${i.slug}-${i.variantId}`}
                    className="flex gap-3 border-b border-dashed border-ink/30 py-3 last:border-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.photo}
                      alt={p.alt}
                      className="h-20 w-16 border border-ink/40 object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="truncate font-fraunces text-[17px] leading-tight text-ink">
                        {p.name}
                      </p>
                      <p className="font-mono text-[9.5px] tracking-[0.12em] text-inksoft">
                        {v.label.toUpperCase()} · n°{p.no}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-1.5">
                        <div className="flex items-center border border-ink/50">
                          <button
                            onClick={() => cart.setQty(i.slug, i.variantId, i.qty - 1)}
                            aria-label="decrease quantity"
                            className="px-2 py-0.5 font-mono text-sm text-ink hover:bg-ink hover:text-paper"
                          >
                            −
                          </button>
                          <span className="min-w-[26px] text-center font-mono text-[11px] text-ink">
                            {i.qty}
                          </span>
                          <button
                            onClick={() => cart.setQty(i.slug, i.variantId, i.qty + 1)}
                            aria-label="increase quantity"
                            className="px-2 py-0.5 font-mono text-sm text-ink hover:bg-ink hover:text-paper"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-mono text-[12px] font-bold text-ink">
                          {inr(v.price * i.qty)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => cart.remove(i.slug, i.variantId)}
                      aria-label={`${t("cart.remove")} ${p.name}`}
                      className="self-start font-mono text-[11px] text-inksoft transition-colors hover:text-riso"
                    >
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* totals */}
            <div className="border-t-2 border-ink bg-paper2 px-5 py-4">
              <dl className="space-y-1.5 font-mono text-[11px] tracking-[0.12em] text-inksoft">
                <div className="flex justify-between">
                  <dt>{t("cart.subtotal")}</dt>
                  <dd className="text-ink">{inr(cart.subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>{t("cart.shipping")}</dt>
                  <dd className="text-ink">
                    {cart.shipping === 0 ? t("cart.free") : inr(cart.shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-ink/30 pt-2 text-[13px] font-bold text-ink">
                  <dt>{t("cart.total")}</dt>
                  <dd>{inr(cart.total)}</dd>
                </div>
              </dl>
              <p className="mt-2 font-mono text-[9px] leading-[1.6] tracking-[0.08em] text-inksoft">
                {cart.shipping > 0 && cart.subtotal < SHIPPING.freeOver
                  ? `Free delivery over ${inr(SHIPPING.freeOver)} — add ${inr(SHIPPING.freeOver - cart.subtotal)} more. `
                  : "Delivery free. "}
                Confirmed on WhatsApp before you pay.
              </p>
              <a
                href="/checkout"
                onClick={() => cart.setOpen(false)}
                className="stamp-border mt-4 block bg-ink px-5 py-3 text-center font-mono text-[11.5px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
              >
                {t("cart.checkout")} →
              </a>
              <button
                onClick={() => {
                  cart.clear();
                }}
                className="mt-3 w-full text-center font-mono text-[9.5px] tracking-[0.18em] text-inksoft underline-offset-4 hover:text-riso hover:underline"
              >
                EMPTY THE BASKET
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
