import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Stamp from "@/components/Stamp";

export const metadata: Metadata = {
  title: "The Craft — from dump to drawing room",
  description:
    "How a Bloody Phool bouquet is made: recycled plastic fibre, hand-bent petals, wired stems, newsprint wrap, red ribbon. No moulds, no machines, no wilting.",
};

const STEPS = [
  {
    verb: "बचाओ",
    en: "RESCUE",
    text: "Recycled plastic fibre — the kind headed for the dump — gets pulled back from the pile and sorted by colour. Trash, but with better plans.",
  },
  {
    verb: "बनाओ",
    en: "BEND",
    text: "Petal by petal, wrapped and twisted by hand around a wired centre. No moulds, no machines, no shortcuts — which is why no two phool are alike.",
  },
  {
    verb: "सजाओ",
    en: "BUNCH",
    text: "Lilies with lavender, tulips with sunflowers — arranged the way a Himalayan meadow does it: crowded, colourful, unbothered.",
  },
  {
    verb: "बाँटो",
    en: "WRAP",
    text: "Newspaper-print paper, a red ribbon, a stamp of luck — the way markets used to wrap things that mattered.",
  },
];

const MATERIALS = [
  {
    k: "RECYCLED PLASTIC FIBRE",
    v: "The petals and leaves — sorted, cut and shaped by hand.",
  },
  {
    k: "WIRED STEM",
    v: "Holds any pose: leaning, half-open, dramatically over a book.",
  },
  {
    k: "NEWSPRINT WRAP",
    v: "The signature packaging — the same paper your grandmother's market used.",
  },
  {
    k: "RED RIBBON + STAMP",
    v: "Tied last, pressed with luck, sent out looking like it has somewhere to be.",
  },
];

const PROCESS = [
  { n: "01", t: "Sort the fibre", d: "By colour, by texture, by mood. The reject pile gets a second look." },
  { n: "02", t: "Cut and crease", d: "Every petal is cut and creased individually — no die-cut sheets." },
  { n: "03", t: "Twist the head", d: "Rolled around a wired centre, petal by petal, until it holds its shape." },
  { n: "04", t: "Pose the stem", d: "Wired, bent, and set so it leans the way the real one would." },
  { n: "05", t: "Wrap and stamp", d: "Newsprint, red ribbon, a stamp of luck. Out the door." },
];

export default function CraftPage() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-8 md:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              THE CRAFT — कारीगरी
            </p>
            <h1 className="mt-3 max-w-2xl font-fraunces text-[clamp(2.3rem,5.6vw,4.2rem)] leading-[1.0] text-ink">
              From dump to drawing room
            </h1>
            <p className="mt-4 max-w-xl font-serif text-[16px] leading-[1.8] text-inksoft">
              The material starts as waste and ends up as something people put on
              their good table. In between: two hands, a pair of scissors, and a
              long argument with a stem. Nothing here is moulded, injected or
              hurried. <span className="font-deva">कूड़े से कहानी तक।</span>
            </p>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="tape stamp-border relative mx-auto max-w-[420px] rotate-1 border-2 border-ink bg-cream p-2.5 shadow-[6px_8px_0_rgba(36,30,22,0.16)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/craft-table.webp"
                alt="A vintage gouache illustration of a workbench with a sunflower, a pot of colourful fibre stems, scissors, newspaper and red ribbon"
                className="block w-full object-cover"
              />
              <p className="mt-2 text-center font-mono text-[8.5px] tracking-[0.14em] text-inksoft">
                THE TABLE — FIBRE, SCISSORS, RIBBON, NEWS
              </p>
            </div>
            <Stamp
              className="absolute -right-5 -top-7 h-28 w-28 text-riso md:-right-8"
              centerLabel="हाथ का बना"
            />
          </Reveal>
        </div>
      </section>

      {/* four verbs */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8 md:py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.en} delay={i * 90}>
              <div className="relative h-full border-t-2 border-ink pt-5">
                <span className="absolute -top-4 right-0 font-fraunces text-5xl text-ink/15">
                  {i + 1}
                </span>
                <h2 className="font-groovy text-[2.6rem] leading-tight text-riso">
                  {s.verb}
                </h2>
                <p className="mt-1 font-mono text-[10px] font-bold tracking-[0.28em] text-inksoft">
                  {s.en}
                </p>
                <p className="mt-3 font-serif text-[14.5px] leading-[1.75] text-inksoft">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* materials */}
      <section className="border-y-2 border-ink/70 bg-paper2">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-20">
          <Reveal className="mb-8">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              WHAT A PHOOL IS MADE OF — सामग्री
            </p>
            <h2 className="mt-2 font-fraunces text-[clamp(1.9rem,4.4vw,3rem)] text-ink">
              Four honest materials
            </h2>
          </Reveal>
          <div className="stamp-border grid gap-px border-2 border-ink bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIALS.map((m) => (
              <div key={m.k} className="bg-cream p-5">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-riso">
                  {m.k}
                </p>
                <p className="mt-2 font-serif text-[14px] leading-[1.7] text-inksoft">
                  {m.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-20">
        <Reveal className="mb-8">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            HOW A BOUQUET LEAVES — पाँच कदम
          </p>
          <h2 className="mt-2 font-fraunces text-[clamp(1.9rem,4.4vw,3rem)] text-ink">
            Five steps, no shortcuts
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="h-full border-t border-ink/60 pt-3">
                <span className="font-fraunces text-3xl text-riso">{s.n}</span>
                <h3 className="mt-1 font-fraunces text-[1.15rem] leading-tight text-ink">
                  {s.t}
                </h3>
                <p className="mt-2 font-serif text-[13.5px] leading-[1.7] text-inksoft">
                  {s.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="stamp-border grid grid-cols-2 border-2 border-ink bg-ink/10 sm:grid-cols-4">
            {[
              { de: "पानी नहीं", en: "NO WATER, EVER" },
              { de: "मुरझावट नहीं", en: "NO WILTING" },
              { de: "पराग नहीं", en: "NO POLLEN" },
              { de: "कूड़ा नहीं", en: "RECYCLED FIBRE" },
            ].map((f) => (
              <div key={f.en} className="bg-cream px-3 py-4 text-center">
                <p className="font-deva text-[1.1rem] text-ink">{f.de}</p>
                <p className="mt-1 font-mono text-[8.5px] tracking-[0.14em] text-inksoft">
                  {f.en}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
