import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import CatalogueGrid from "@/components/CatalogueGrid";

export const metadata: Metadata = {
  title: "The Guldasta Shop — six blooms that never wilt",
  description:
    "Shop the Bloody Phool guldasta: sunflower, gulab, tulip, lily, sadabahar and gerbera, handmade from recycled plastic fibre. Order on WhatsApp, pay on confirmation.",
};

export default function ShopPage() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />

      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-8 md:pt-16">
        <Reveal>
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            THE SHOP — दुकान · ਦੁਕਾਨ
          </p>
          <h1 className="mt-3 max-w-3xl font-fraunces text-[clamp(2.2rem,5.6vw,4.2rem)] leading-[1.0] text-ink">
            Pick a bloom. She wraps it in newsprint.
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-[15.5px] leading-[1.75] text-inksoft">
            Every stem is bent by hand from recycled plastic fibre, so sizes and
            moods vary a little — that is the point, not a defect. Choose a
            bloom, choose a bunch, send the order on WhatsApp. Prices are
            indicative and confirmed before you pay.{" "}
            <span className="font-deva">
              हर फूल हाथ का बना — कोई भी मशीन नहीं।
            </span>
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-8 md:pb-28">
        <CatalogueGrid showFilters />
      </section>

      <SiteFooter />
    </main>
  );
}
