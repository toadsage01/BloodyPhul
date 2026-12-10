import type { Metadata } from "next";
import Link from "next/link";
import { getSiteData } from "@/lib/store";
import { GARDENS } from "@/lib/gardens";
import { inr } from "@/lib/config";
import AddButton from "@/components/AddButton";
import FlowerGlyph from "@/components/FlowerGlyph";

export const metadata: Metadata = {
  title: "Shop — ten chenille bouquets",
  description:
    "Ten popular chenille flowers, ten bouquets. Sunflower, rose, tulip, lily, gerbera, daisy, jasmine, lavender, peony and orchid — hand-bent from recycled plastic fibre.",
};

export const dynamic = "force-dynamic";

export default function ShopPage() {
  const data = getSiteData();
  return (
    <main className="min-h-screen bg-paper px-[clamp(18px,4vw,56px)] pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-semibold tracking-[0.32em] text-muted uppercase">
          The shop — दुकान
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1.02] tracking-tight text-ink">
          Ten gardens. Ten bouquets.
        </h1>
        <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Every bouquet is bent by hand from recycled plastic fibre, so no two are
          identical — that is the point, not a defect. Prices are dummy sample
          rates for now; she confirms the real one on WhatsApp before you pay.{" "}
          <span className="font-deva text-ink">हर फूल हाथ का बना।</span>
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {GARDENS.map((g) => {
            const price = data.products[g.id]?.price ?? g.price;
            const active = data.products[g.id]?.active !== false;
            return (
              <article
                key={g.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/75"
              >
                <Link href={`/#${g.id}`} className="relative block overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.photo}
                    alt={`A hand-tied ${g.name.toLowerCase()} bouquet made from soft chenille fibre`}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.16em] text-muted uppercase">
                    Garden {g.no}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-deva text-[13px] leading-none text-muted">{g.hindi}</p>
                  <h2 className="mt-1 font-display text-[22px] font-bold leading-none text-ink">
                    {g.name}
                  </h2>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted">{g.note}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <p className="font-display text-[16px] font-bold text-ink">{inr(price)}</p>
                    <AddButton id={g.id} price={price} active={active} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-white/60 p-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <FlowerGlyph type="jasmine" size={30} />
            <p className="max-w-md text-[13px] leading-relaxed text-muted">
              Custom colours, custom counts, custom wrapping — she bends to order.
              Message first, decide later.
            </p>
          </div>
          <a
            href={`https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent(
              "Namaste Bloody Phool! I want a custom bouquet.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-5 py-3 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase hover:bg-crimson"
          >
            Ask for a custom bouquet
          </a>
        </div>
      </div>
    </main>
  );
}
