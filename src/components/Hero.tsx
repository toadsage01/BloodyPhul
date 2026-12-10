import Stamp from "./Stamp";
import Reveal from "./Reveal";
import { Flower } from "./Flower";

/** The newspaper lede: headline, two-column body, taped field photo + field notes. */
export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16">
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-riso">
            THE LEDE — ख़बर जो सबसे ज़रूरी है
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,6.5vw,4.9rem)] leading-[1.02]">
            Phool,
            <br />
            not fools.
          </h1>
          <p className="mt-4 font-deva text-xl italic text-inksoft md:text-2xl">
            ब्लडी फूल — ये <span className="font-display not-italic text-crimson">फूल</span> हैं, fool नहीं।
          </p>
          <div className="cols-2 mt-7 font-serif text-[15.5px] leading-[1.75] text-inksoft md:text-[16.5px]">
            <p>
              Somewhere between a Punjabi joke and a Garhwali blessing, a small
              workshop in the Himalayan foothills bends recycled plastic fibre —
              the very material we throw away — into flowers that refuse to
              die. <em>फूल जो मुरझाएँ नहीं। ਫੁੱਲ ਜੋ ਮੁਰਝਾਏ ਨਹੀਂ।</em>
            </p>
            <p className="mt-4">
              Every sunflower, gulab and tulip is wrapped, twisted and shaped by
              hand, tied in newspaper-print paper with a red ribbon — the same
              way makhans were wrapped in your grandmother&apos;s market. No
              water, no wilting, no pollen, no goodbye. Just a bouquet with a
              lifetime warranty against <em>murjhapan</em>.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#guldasta"
              className="stamp-border bg-ink px-6 py-3 font-mono text-[12px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1 hover:scale-[1.03]"
            >
              BROWSE THE GULDASTA →
            </a>
            <a
              href="#phooldei"
              className="rule font-mono text-[12px] tracking-[0.2em] text-inksoft hover:text-ink"
            >
              फूलदेई — WHERE IT STARTED
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative mx-auto max-w-[380px] rotate-2">
            <div className="tape stamp-border relative border-2 border-ink bg-cream p-3 shadow-[6px_8px_0_rgba(36,30,22,0.15)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bouquet-sunflower-wrap.webp"
                alt="A hand with henna holding a pipe-cleaner sunflower bouquet wrapped in newspaper print paper with a red ribbon"
                className="block aspect-[4/5] w-full object-cover"
              />
              <p className="mt-3 flex items-baseline justify-between font-mono text-[10px] tracking-[0.18em] text-inksoft">
                <span>FIG. 01 — THE SUNFLOWER GULDASTA</span>
                <span>RAW · WRAPPED · TIED</span>
              </p>
            </div>
            <Stamp className="absolute -right-7 -top-9 h-28 w-28 text-riso md:-right-10 md:h-32 md:w-32" />
          </div>

          {/* field notes card */}
          <div className="mx-auto mt-8 max-w-[380px] border-y border-ink/30 py-4 font-mono text-[10.5px] leading-[1.9] tracking-[0.14em] text-inksoft">
            <div className="grid grid-cols-2 gap-x-6">
              <p>
                COORDINATES
                <br />
                <span className="text-ink">30°43&apos;N · 79°36&apos;E</span>
                <br />
                VALLEY OF FLOWERS
              </p>
              <p className="text-right">
                STATE
                <br />
                <span className="text-ink">UTTARAKHAND · INDIA</span>
                <br />
                SEASON — <span className="text-ink">ALWAYS</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <Flower className="pointer-events-none absolute -left-6 top-40 hidden h-10 w-10 text-lilac lg:block" />
      <Flower className="pointer-events-none absolute bottom-24 left-1/2 hidden h-8 w-8 text-sunflower xl:block" />
    </section>
  );
}
