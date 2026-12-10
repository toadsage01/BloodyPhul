"use client";

import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/config";
import { minPrice, type Product } from "@/lib/products";
import { Flower } from "./Flower";

/** One seed-packet card. The whole card links to the product; the button adds. */
export default function ProductCard({ p, index }: { p: Product; index: number }) {
  const cart = useCart();
  const cheapest = p.variants.reduce((a, b) => (b.price < a.price ? b : a), p.variants[0]);

  return (
    <article
      className={`group relative stamp-border border-2 border-ink bg-cream p-3 shadow-[5px_6px_0_rgba(36,30,22,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 ${
        index % 2 === 0 ? "sm:-rotate-[0.5deg]" : "sm:rotate-[0.5deg]"
      }`}
    >
      <a
        href={`/shop/${p.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${p.name} — ${p.hindi}`}
      />

      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.photo}
          alt={p.alt}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-2.5 top-2.5 bg-riso px-2 py-1 font-mono text-[8.5px] font-bold tracking-[0.16em] text-paper">
          {p.badge}
        </span>
        {p.note && (
          <span className="absolute right-2.5 top-2.5 border border-ink bg-paper px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] text-inksoft">
            RENDER
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[9.5px] tracking-[0.22em] text-inksoft">
          n°{p.no}
        </span>
        <span className="font-groovy text-[1.55rem] leading-none text-crimson">
          {p.hindi}
        </span>
      </div>
      <h3 className="mt-1 font-fraunces text-[1.55rem] leading-tight text-ink">
        {p.name}
      </h3>
      <p className="font-gur text-[12px] text-inksoft">{p.punjabi}</p>
      <p className="mt-2 font-serif text-[13.5px] italic leading-snug text-inksoft">
        “{p.tagline}”
      </p>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-ink/40 pt-3">
        <p className="font-mono text-[10px] tracking-[0.16em] text-ink">
          FROM {inr(minPrice(p))}
        </p>
        <button
          onClick={() => cart.add(p.slug, cheapest.id, 1)}
          className="stamp-border relative z-20 bg-ink px-2.5 py-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] text-paper transition-transform hover:-rotate-1"
          aria-label={`Add ${p.name} to basket, ${cheapest.label}, ${inr(cheapest.price)}`}
        >
          ADD
        </button>
      </div>

      <Flower
        className="pointer-events-none absolute -right-3 -top-3 h-7 w-7 rotate-12 text-sunflower transition-transform duration-500 group-hover:rotate-45"
        holeColor="var(--color-paper)"
      />
    </article>
  );
}
