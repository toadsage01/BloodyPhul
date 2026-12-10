"use client";

import { useEffect, useState } from "react";
import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import { Flower } from "@/components/Flower";
import { useCart } from "@/lib/cart-context";
import { useVoice } from "@/components/VoiceProvider";
import { buildOrderMessage, type Customer } from "@/lib/order";
import { PRODUCTS } from "@/lib/products";
import { inr, waLink } from "@/lib/config";

const EMPTY: Customer = {
  name: "",
  phone: "",
  address: "",
  pincode: "",
  note: "",
};

export default function CheckoutPage() {
  const cart = useCart();
  const { t } = useVoice();
  const [customer, setCustomer] = useState<Customer>(EMPTY);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [ref] = useState(() => "BP-" + Math.random().toString(36).slice(2, 8).toUpperCase());

  useEffect(() => {
    if (cart.items.length === 0 && sent) setSent(false);
  }, [cart.items.length, sent]);

  const message = buildOrderMessage(
    cart.items,
    cart.subtotal,
    cart.shipping,
    cart.total,
    customer,
  );
  const waHref = waLink(message);

  if (cart.items.length === 0) {
    return (
      <main className="grain min-h-screen overflow-x-clip">
        <Masthead />
        <Ticker />
        <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-8">
          <Flower className="h-20 w-20 text-sunflower" />
          <h1 className="mt-6 font-fraunces text-[clamp(1.9rem,4vw,2.8rem)] italic leading-tight text-ink">
            The basket is empty.
          </h1>
          <p className="mt-3 max-w-md font-serif text-[15px] leading-[1.8] text-inksoft">
            Nothing to send yet. Pick a bloom from the guldasta — she will bend it,
            wrap it in newsprint and tie the red ribbon herself.
          </p>
          <a
            href="/shop"
            className="stamp-border mt-7 bg-ink px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
          >
            {t("checkout.back")} →
          </a>
        </section>
        <SiteFooter />
      </main>
    );
  }

  if (sent) {
    return (
      <main className="grain min-h-screen overflow-x-clip">
        <Masthead />
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-8 md:py-20">
          <div className="stamp-border border-2 border-ink bg-cream p-6 md:p-8">
            <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-riso">
              ORDER READY — {ref}
            </p>
            <h1 className="mt-3 font-fraunces text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.02] text-ink">
              Now send it to her on WhatsApp.
            </h1>
            <p className="mt-3 font-serif text-[15px] leading-[1.8] text-inksoft">
              Nothing has been charged. Send the message below; she replies with
              the confirmed total and the payment details. If the number is still
              a placeholder, this is the moment to tell her to fix it.
            </p>

            <pre className="mt-5 max-h-[320px] overflow-auto whitespace-pre-wrap border border-ink/40 bg-paper p-4 font-mono text-[11px] leading-[1.7] text-ink">
              {message}
            </pre>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="stamp-border bg-ink px-6 py-3 font-mono text-[11px] font-bold tracking-[0.18em] text-paper transition-transform hover:-rotate-1"
              >
                {t("checkout.whatsapp")} →
              </a>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(message);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch {
                    /* clipboard blocked — the pre is selectable */
                  }
                }}
                className="stamp-border border-ink bg-cream px-6 py-3 font-mono text-[11px] font-bold tracking-[0.18em] text-ink transition-transform hover:rotate-1"
              >
                {copied ? "COPIED — जोड़ दिया" : t("checkout.copy")}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink/40 pt-4">
              <a href="/shop" className="rule font-mono text-[10px] font-bold tracking-[0.18em] text-ink hover:text-riso">
                {t("checkout.back")}
              </a>
              <button
                onClick={() => cart.clear()}
                className="font-mono text-[9.5px] tracking-[0.16em] text-inksoft underline-offset-4 hover:text-riso hover:underline"
              >
                EMPTY THE BASKET
              </button>
            </div>
          </div>
        </section>
        <SiteFooter />
      </main>
    );
  }

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setCustomer((c) => ({ ...c, [k]: e.target.value }));

  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-16">
        <div className="mb-8">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            THE ORDER — बस बोल दो
          </p>
          <h1 className="mt-2 font-fraunces text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] text-ink">
            Where should the phool go?
          </h1>
          <p className="mt-2 font-serif text-[14.5px] italic text-inksoft">
            Fill the four lines, then send it on WhatsApp. She confirms before you
            pay.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* the form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
                setError(t("checkout.required"));
                return;
              }
              setError("");
              setSent(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="stamp-border border-2 border-ink bg-cream p-5 md:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-inksoft">
                  {t("checkout.name")} — नाम *
                </span>
                <input
                  value={customer.name}
                  onChange={set("name")}
                  required
                  autoComplete="name"
                  className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink outline-none placeholder:text-inksoft/40 focus:border-riso"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-inksoft">
                  {t("checkout.phone")} — फ़ोन *
                </span>
                <input
                  value={customer.phone}
                  onChange={set("phone")}
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink outline-none placeholder:text-inksoft/40 focus:border-riso"
                  placeholder="+91"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-inksoft">
                {t("checkout.address")} — पता *
              </span>
              <input
                value={customer.address}
                onChange={set("address")}
                required
                autoComplete="street-address"
                className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink outline-none placeholder:text-inksoft/40 focus:border-riso"
                placeholder="House, street, area, city"
              />
            </label>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-inksoft">
                  {t("checkout.pincode")} — पिनकोड
                </span>
                <input
                  value={customer.pincode}
                  onChange={set("pincode")}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink outline-none placeholder:text-inksoft/40 focus:border-riso"
                  placeholder="248001"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-inksoft">
                  {t("checkout.note")}
                </span>
                <input
                  value={customer.note}
                  onChange={set("note")}
                  className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 font-serif text-[15px] text-ink outline-none placeholder:text-inksoft/40 focus:border-riso"
                  placeholder="Colours, a date, a message"
                />
              </label>
            </div>

            {error && (
              <p className="mt-3 font-serif text-[13.5px] italic text-crimson">{error}</p>
            )}

            <button
              type="submit"
              className="stamp-border mt-5 bg-ink px-7 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
            >
              {t("checkout.submit")} — {inr(cart.total)}
            </button>
            <p className="mt-3 font-mono text-[8.5px] leading-[1.7] tracking-[0.1em] text-inksoft">
              NO PAYMENT IS TAKEN HERE. THE ORDER GOES ON WHATSAPP AND IS CONFIRMED
              BY HER BEFORE ANY MONEY MOVES.
            </p>
          </form>

          {/* summary */}
          <aside className="stamp-border border-2 border-ink bg-paper2 p-5 md:p-6 lg:sticky lg:top-16">
            <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-ink">
              {t("checkout.summary")} — {ref}
            </p>
            <ul className="mt-4 space-y-3">
              {cart.items.map((i) => {
                const p = PRODUCTS.find((x) => x.slug === i.slug);
                const v = p?.variants.find((x) => x.id === i.variantId);
                if (!p || !v) return null;
                return (
                  <li key={`${i.slug}-${i.variantId}`} className="flex gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.photo}
                      alt=""
                      className="h-16 w-12 border border-ink/40 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-fraunces text-[15px] leading-tight text-ink">
                        {p.name}
                      </p>
                      <p className="font-mono text-[9px] tracking-[0.1em] text-inksoft">
                        {v.label.toUpperCase()} · n°{p.no}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-ink">
                        {i.qty} × {inr(v.price)}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] font-bold text-ink">
                      {inr(v.price * i.qty)}
                    </p>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 space-y-1.5 border-t border-dashed border-ink/40 pt-3 font-mono text-[11px] tracking-[0.1em] text-inksoft">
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
              <div className="flex justify-between border-t border-ink/30 pt-2 text-[12.5px] font-bold text-ink">
                <dt>{t("cart.total")}</dt>
                <dd>{inr(cart.total)}</dd>
              </div>
            </dl>
            <p className="mt-3 font-mono text-[8.5px] leading-[1.7] tracking-[0.08em] text-inksoft">
              INDICATIVE TOTAL. SHE CONFIRMS THE FINAL PRICE AND THE POSTAGE ON
              WHATSAPP BEFORE YOU PAY.
            </p>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
