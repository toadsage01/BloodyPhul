"use client";

import { useCart } from "@/lib/cart-context";
import { inr } from "@/lib/config";
import type { Garden } from "@/lib/gardens";
import FlowerGlyph from "./FlowerGlyph";

export default function GardenSection({
  g,
  index,
  isActive,
  tagline,
  price,
  active,
  onPhoto,
  showHint,
  announcement,
}: {
  g: Garden;
  index: number;
  isActive: boolean;
  tagline: string;
  price: number;
  active: boolean;
  onPhoto: () => void;
  showHint?: boolean;
  announcement?: string;
}) {
  const cart = useCart();
  const soldOut = !active;
  const Heading = index === 0 ? "h1" : "h2";

  return (
    <section id={g.id} className="garden-section" aria-label={`Garden ${g.no} — ${g.name}`}>
      <div className="garden-inner">
        <div
          className={`garden-copy ${isActive ? "is-in" : ""}`}
          style={{ ["--petal-color" as string]: g.colors.petal }}
        >
          {announcement && (
            <p className="mb-4 inline-block rounded-full border border-ink/25 bg-white/60 px-4 py-1.5 text-[9.5px] font-semibold tracking-[0.18em] text-ink uppercase">
              {announcement}
            </p>
          )}
          <p className="garden-overline">
            Garden {g.no} / 10 · {g.hindi}
          </p>
          <p className="garden-hindi">{g.hindi}</p>
          <Heading className="garden-name">{g.name}</Heading>
          <p className="garden-tagline">{tagline}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              className="garden-cta"
              onClick={() => cart.add(g.id, 1)}
              disabled={soldOut}
              style={soldOut ? { opacity: 0.45 } : undefined}
            >
              <FlowerGlyph type="sunflower" size={18} />
              <span>{soldOut ? "Resting — sold out" : "Add bouquet"}</span>
              <span className="garden-price">{inr(price)}</span>
            </button>
            <button className="garden-ghost" onClick={onPhoto}>
              See photo
            </button>
          </div>

          <p className="garden-note">{g.note}</p>
        </div>
      </div>

      {showHint && (
        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll to change gardens</span>
          <span className="text-[15px]">↓</span>
        </div>
      )}
    </section>
  );
}
