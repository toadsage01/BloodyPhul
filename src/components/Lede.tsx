import Reveal from "./Reveal";
import Stamp from "./Stamp";

const STATS = [
  { n: "6", label: "BLOOMS IN SHOWCASE" },
  { n: "0", label: "WATERINGS, EVER" },
  { n: "∞", label: "SEASONS OF BLOOM" },
  { n: "1", label: "WORKSHOP, IN THE HILLS" },
];

/** The lede: the story in two columns, a taped field photo, and the numbers. */
export default function Lede() {
  return (
    <section id="lede" className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-8 md:pb-20 md:pt-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="font-mono text-[11px] font-bold tracking-[0.3em] text-riso">
            THE LEDE — ख़बर जो सबसे ज़रूरी है
          </p>
          <h2 className="mt-3 font-fraunces text-[clamp(2.1rem,4.8vw,3.7rem)] leading-[1.02] text-ink">
            The bouquet that <em>outlived</em> the garden.
          </h2>
          <p className="mt-4 font-deva text-xl italic text-inksoft md:text-2xl">
            ब्लडी फूल — ये <span className="font-groovy not-italic text-crimson">फूल</span> हैं,
            fool नहीं।
          </p>
          <div className="cols-2 mt-7 font-serif text-[15.5px] leading-[1.75] text-inksoft md:text-[16.5px]">
            <p>
              Somewhere between a Punjabi joke and a Garhwali blessing, a small
              workshop in the Himalayan foothills bends recycled plastic fibre —
              the very material we throw away — into flowers that refuse to die.{" "}
              <em>फूल जो मुरझाएँ नहीं। ਫੁੱਲ ਜੋ ਮੁਰਝਾਏ ਨਹੀਂ।</em>
            </p>
            <p className="mt-4">
              Every sunflower, gulab and tulip is wrapped, twisted and shaped by
              hand, tied in newspaper-print paper with a red ribbon — the same way
              makhans were wrapped in your grandmother&apos;s market. No water, no
              wilting, no pollen, no goodbye. Just a bouquet with a lifetime
              warranty against <em>murjhapan</em>.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#guldasta"
              className="stamp-border bg-ink px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
            >
              SEE THE SIX BLOOMS →
            </a>
            <a
              href="/craft"
              className="rule font-mono text-[11px] font-bold tracking-[0.2em] text-ink transition-colors hover:text-riso"
            >
              HOW IT IS MADE — कारीगरी
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative mx-auto max-w-[400px] rotate-2">
            <div className="tape stamp-border relative border-2 border-ink bg-cream p-3 shadow-[6px_8px_0_rgba(36,30,22,0.15)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bouquet-sunflower-wrap.webp"
                alt="A hand with henna holding a pipe-cleaner sunflower bouquet wrapped in newspaper-print paper with a red ribbon"
                className="block aspect-[4/5] w-full object-cover"
              />
              <p className="mt-3 flex items-baseline justify-between font-mono text-[10px] tracking-[0.16em] text-inksoft">
                <span>FIG. 01 — THE SUNFLOWER GULDASTA</span>
                <span>WRAPPED · TIED</span>
              </p>
            </div>
            <Stamp className="absolute -right-7 -top-9 h-28 w-28 text-riso md:-right-10 md:h-32 md:w-32" />
          </div>
          <p className="mx-auto mt-6 max-w-[400px] font-serif text-[13.5px] italic leading-[1.7] text-inksoft">
            The signature wrap: newsprint, a red ribbon, and a stamp of luck.
            Every bouquet leaves the table looking like it has somewhere to be.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <div className="grid grid-cols-2 border-y-2 border-ink/70 sm:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="border-ink/25 px-3 py-5 text-center sm:border-l first:border-l-0"
            >
              <p className="font-fraunces text-[2.4rem] leading-none text-ink sm:text-[2.9rem]">
                {s.n}
              </p>
              <p className="mt-2 font-mono text-[9px] tracking-[0.22em] text-inksoft">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
