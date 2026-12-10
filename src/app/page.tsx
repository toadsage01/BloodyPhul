import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Lede from "@/components/Lede";
import Reveal from "@/components/Reveal";
import CatalogueGrid from "@/components/CatalogueGrid";
import WordGarden from "@/components/WordGarden";
import PhoolDeiBand from "@/components/PhoolDeiBand";
import CraftSection from "@/components/CraftSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />
      <Hero />
      <Lede />

      {/* the catalogue */}
      <section id="guldasta" className="border-t-2 border-ink/70 bg-paper2">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
          <Reveal className="mb-12 text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              THE CATALOGUE — माल नज़र करो
            </p>
            <h2 className="mt-3 font-fraunces text-[clamp(2.1rem,5vw,3.8rem)] leading-[1.02] text-ink">
              The Guldasta Collection
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-[15.5px] italic leading-relaxed text-inksoft">
              Six blooms, currently in showcase. Each one is bent by hand, so no
              two are ever identical — like phool, like people.{" "}
              <span className="font-deva not-italic">एक-एक डंठल, एक-एक किस्सा।</span>
            </p>
          </Reveal>

          <CatalogueGrid limit={6} />

          <Reveal className="mt-12 text-center">
            <a
              href="/shop"
              className="rule font-mono text-[11px] font-bold tracking-[0.22em] text-ink transition-colors hover:text-riso"
            >
              SEE ALL SIX + CUSTOM ORDERS →
            </a>
          </Reveal>
        </div>
      </section>

      <WordGarden />
      <PhoolDeiBand />
      <CraftSection />
      <SiteFooter />
    </main>
  );
}
