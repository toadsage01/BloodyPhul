"use client";

import { useState } from "react";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

/** The grid of seed packets, with optional category chips. */
export default function CatalogueGrid({
  limit,
  showFilters = false,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [cat, setCat] = useState<"all" | Category>("all");

  const list = PRODUCTS.filter((p) => cat === "all" || p.categories.includes(cat));
  const shown = limit ? list.slice(0, limit) : list;

  return (
    <div>
      {showFilters && (
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="filter the catalogue"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`stamp-border px-3.5 py-2 font-mono text-[10px] font-bold tracking-[0.18em] transition-all ${
                cat === c.id
                  ? "bg-ink text-paper"
                  : "bg-cream text-ink hover:bg-paper2"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 80}>
            <ProductCard p={p} index={i} />
          </Reveal>
        ))}
      </div>

      {showFilters && shown.length === 0 && (
        <p className="mt-10 text-center font-serif italic text-inksoft">
          Nothing in this drawer yet — the flowers are still being bent.
        </p>
      )}
    </div>
  );
}
