import FieldHud from "./FieldHud";
import Stamp from "./Stamp";

/** The panorama hero: a Himalayan spring, the wordmark's big brother, field-notes HUD. */
export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[74vh] max-h-[900px] min-h-[560px] overflow-hidden bg-paper2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-valley.webp"
          alt="A vintage travel-poster illustration of a Himalayan valley in spring: terraced green meadows, snow-capped peaks, a stone hut, red poppies and blue cornflowers"
          className="absolute inset-0 h-full w-full animate-kenburns object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(246,239,223,0.92) 0%, rgba(246,239,223,0.55) 34%, rgba(246,239,223,0.06) 58%, rgba(246,239,223,0.5) 100%)",
          }}
          aria-hidden="true"
        />

        {/* headline over the sky */}
        <div className="absolute left-4 top-[13%] max-w-[680px] pr-4 sm:left-8 sm:top-[15%]">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            THE FOLIO — अंक №02 · चैत्र EDITION
          </p>
          <h1 className="mt-3 font-fraunces text-[clamp(2.9rem,7.6vw,6.2rem)] leading-[0.92] tracking-[-0.02em] text-ink">
            Phool, <em>not</em> fools.
          </h1>
          <p className="mt-2.5 font-deva text-[clamp(1.05rem,2.2vw,1.45rem)] italic text-ink/80">
            फूल, fool नहीं।
          </p>
          <p className="mt-4 max-w-[440px] font-serif text-[15px] leading-[1.75] text-inksoft md:text-[16px]">
            Handmade flowers of recycled plastic fibre, bent petal by petal in
            the Himalayan foothills. They never wilt. They never apologise.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="/shop"
              className="stamp-border bg-ink px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1 hover:scale-[1.02]"
            >
              BROWSE THE GULDASTA →
            </a>
            <a
              href="/phool-dei"
              className="rule font-mono text-[11px] font-bold tracking-[0.2em] text-ink transition-colors hover:text-riso"
            >
              THE PHOOLDEI EDIT
            </a>
          </div>
        </div>

        {/* field notes, pinned to the picture */}
        <div className="absolute right-4 top-[14%] hidden max-w-[190px] lg:block xl:right-10">
          <div className="border border-ink/25 bg-paper/85 p-3 backdrop-blur-[1px]">
            <FieldHud
              align="right"
              rows={[
                { label: "STATE", lines: ["UTTARAKHAND · INDIA"] },
                { label: "ELEVATION", lines: ["3,600 M"] },
                { label: "SEASON", lines: ["ALWAYS"] },
              ]}
            />
          </div>
        </div>

        <div className="absolute bottom-[104px] left-4 hidden max-w-[190px] lg:block xl:left-10">
          <div className="border border-ink/25 bg-paper/85 p-3 backdrop-blur-[1px]">
            <FieldHud
              rows={[
                { label: "COORDINATES", lines: ["30°43′N · 79°36′E", "VALLEY OF FLOWERS"] },
                { label: "WEATHER", lines: ["PERPETUAL SPRING"] },
              ]}
            />
          </div>
        </div>

        {/* mobile field note */}
        <div className="absolute bottom-12 right-4 border border-ink/25 bg-paper/85 px-3 py-2 font-mono text-[9px] tracking-[0.18em] text-inksoft lg:hidden">
          30°43′N · 79°36′E — PERPETUAL SPRING
        </div>

        <Stamp
          className="absolute -bottom-2 right-4 z-10 hidden h-24 w-24 text-riso md:block lg:right-10"
          centerLabel="देहरी"
        />

        <div className="absolute inset-x-0 bottom-3 flex items-end justify-between px-4 font-mono text-[9px] tracking-[0.28em] text-inksoft sm:px-8">
          <span>SCROLL — नीचे ↓</span>
          <span className="hidden sm:block">BLOODY PHOOL · EST. CHAITRA</span>
        </div>
      </div>
    </section>
  );
}
