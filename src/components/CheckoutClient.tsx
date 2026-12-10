"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { GARDENS } from "@/lib/gardens";
import { inr } from "@/lib/config";
import { buildOrderMessage, type Customer } from "@/lib/order";
import FlowerGlyph from "./FlowerGlyph";

const EMPTY: Customer = { name: "", phone: "", address: "", pincode: "", note: "" };

export default function CheckoutClient({
  settings,
}: {
  settings: { whatsapp: string; checkoutNote: string };
}) {
  const cart = useCart();
  const [customer, setCustomer] = useState<Customer>(EMPTY);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [ref] = useState(() => "BP-" + Math.random().toString(36).slice(2, 8).toUpperCase());

  useEffect(() => {
    if (cart.items.length === 0 && sent) setSent(false);
  }, [cart.items.length, sent]);

  const lines = cart.items.map((i) => {
    const g = GARDENS.find((x) => x.id === i.gardenId);
    return {
      name: g ? `${g.name} bouquet (${g.hindi})` : i.gardenId,
      qty: i.qty,
      price: cart.priceOf(i.gardenId),
    };
  });

  const message = buildOrderMessage(lines, cart.subtotal, cart.shipping, cart.total, customer);
  const waHref = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;

  if (cart.items.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 py-24 text-center">
        <FlowerGlyph type="sunflower" size={64} />
        <h1 className="mt-5 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-ink">
          Nothing to send yet.
        </h1>
        <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
          Pick a garden first — the bouquet will be waiting right here.
        </p>
        <a
          href="/shop"
          className="mt-6 rounded-full bg-ink px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase"
        >
          Browse the ten
        </a>
      </main>
    );
  }

  if (sent) {
    return (
      <main className="bg-paper px-[clamp(18px,4vw,56px)] py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-6 sm:p-9">
          <p className="text-[9.5px] font-semibold tracking-[0.28em] text-muted uppercase">
            Order ready — {ref}
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,4.4vw,2.9rem)] font-bold leading-tight text-ink">
            Send it to her on WhatsApp.
          </h1>
          <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
            Nothing has been charged. Send the message below; she replies with the
            confirmed bouquet and the payment details.
          </p>

          <pre className="mt-5 max-h-[320px] overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-cream/50 p-4 font-mono text-[11px] leading-[1.7] text-ink">
            {message}
          </pre>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase hover:bg-crimson"
            >
              Open WhatsApp →
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {
                  /* clipboard unavailable */
                }
              }}
              className="rounded-full border border-line bg-white px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-ink uppercase"
            >
              {copied ? "Copied" : "Copy the order"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <a href="/shop" className="text-[10px] font-semibold tracking-[0.18em] text-ink uppercase hover:text-crimson">
              Back to the shop
            </a>
            <button
              onClick={() => cart.clear()}
              className="text-[9px] font-semibold tracking-[0.16em] text-muted uppercase hover:text-crimson"
            >
              Empty the basket
            </button>
          </div>
        </div>
      </main>
    );
  }

  const set =
    (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setCustomer((c) => ({ ...c, [k]: e.target.value }));

  return (
    <main className="bg-paper px-[clamp(18px,4vw,56px)] py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-semibold tracking-[0.32em] text-muted uppercase">
          Checkout — बस बोल दो
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-ink">
          Where should the phool go?
        </h1>
        <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
          Fill the four lines, then send it on WhatsApp. {settings.checkoutNote}
        </p>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
                setError("Name, phone and address are needed — she has to know where to send the phool.");
                return;
              }
              setError("");
              setSent(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-3xl border border-line bg-white p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                  Name — नाम *
                </span>
                <input
                  value={customer.name}
                  onChange={set("name")}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
                />
              </label>
              <label className="block">
                <span className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                  Phone — फ़ोन *
                </span>
                <input
                  value={customer.phone}
                  onChange={set("phone")}
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91"
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                Address — पता *
              </span>
              <input
                value={customer.address}
                onChange={set("address")}
                required
                autoComplete="street-address"
                placeholder="House, street, area, city"
                className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
              />
            </label>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                  Pincode — पिनकोड
                </span>
                <input
                  value={customer.pincode}
                  onChange={set("pincode")}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="248001"
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
                />
              </label>
              <label className="block">
                <span className="text-[9px] font-semibold tracking-[0.22em] text-muted uppercase">
                  Note (optional)
                </span>
                <input
                  value={customer.note}
                  onChange={set("note")}
                  placeholder="Colours, a date, a message"
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-ink"
                />
              </label>
            </div>

            {error && (
              <p className="mt-3 text-[13px] italic text-crimson">{error}</p>
            )}

            <button
              type="submit"
              className="mt-6 rounded-full bg-ink px-7 py-3.5 text-[10.5px] font-semibold tracking-[0.18em] text-paper uppercase transition-transform hover:-rotate-1 hover:bg-crimson"
            >
              Place the order — {inr(cart.total)}
            </button>
            <p className="mt-3 text-[9px] leading-relaxed tracking-[0.1em] text-muted">
              NO PAYMENT IS TAKEN HERE. THE ORDER GOES ON WHATSAPP AND IS CONFIRMED BY
              HER BEFORE ANY MONEY MOVES.
            </p>
          </form>

          <aside className="rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-28">
            <p className="text-[10px] font-semibold tracking-[0.24em] text-muted uppercase">
              Your basket — {cart.count}
            </p>
            <ul className="mt-4 space-y-3">
              {cart.items.map((i) => {
                const g = GARDENS.find((x) => x.id === i.gardenId);
                if (!g) return null;
                return (
                  <li key={i.gardenId} className="flex gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.photo}
                      alt=""
                      className="h-16 w-14 rounded-lg border border-line object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[14px] font-semibold leading-tight text-ink">
                        {g.name}
                      </p>
                      <p className="font-deva text-[11px] text-muted">{g.hindi} bouquet</p>
                      <p className="mt-0.5 font-mono text-[10px] text-muted">
                        {i.qty} × {inr(cart.priceOf(i.gardenId))}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] font-semibold text-ink">
                      {inr(cart.priceOf(i.gardenId) * i.qty)}
                    </p>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 space-y-1.5 border-t border-line font-mono text-[11px] text-muted">
              <div className="flex justify-between pt-3">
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
            <p className="mt-3 text-[9px] leading-relaxed tracking-[0.08em] text-muted">
              INDICATIVE TOTAL — DUMMY RATES FOR NOW. SHE CONFIRMS THE FINAL PRICE ON
              WHATSAPP BEFORE YOU PAY.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
