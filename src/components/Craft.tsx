import Reveal from "./Reveal";

const STEPS = [
  {
    verb: "बचाओ",
    en: "RESCUE",
    text: "Recycled plastic fibre — the kind headed for the dump — gets pulled back from the pile. Trash, but with better plans.",
  },
  {
    verb: "बनाओ",
    en: "BEND",
    text: "Petal by petal, wrapped and twisted by hand. No moulds, no machines, no shortcuts — which is why no two phool are alike.",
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

const FACTS = [
  { de: "पानी नहीं", en: "no watering, ever — zero guilt trip" },
  { de: "मुरझावट नहीं", en: "no wilting — no goodbye scenes" },
  { de: "पराग नहीं", en: "no pollen — sneeze-free romance" },
  { de: "कूड़ा नहीं", en: "recycled fibre — one less thing in the dump" },
];

/** The craft story — dump to drawing room, in four verbs. */
export default function Craft() {
  return (
    <section id="craft" className="border-t-2 border-ink/70 bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="mb-12 text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-riso">
            THE CRAFT — कारीगरी
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.9rem)]">
            From dump to drawing room
          </h2>
          <p className="mt-4 font-deva text-lg italic text-inksoft">
            कूड़े से कहानी तक — चार बातें, चार अक्षर।
          </p>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.en} delay={i * 90}>
              <div className="relative h-full border-t-2 border-ink pt-5">
                <span className="absolute -top-4 right-0 font-display text-5xl text-ink/15">
                  {i + 1}
                </span>
                <h3 className="font-groovy text-4xl text-riso">{s.verb}</h3>
                <p className="mt-1 font-mono text-[10.5px] tracking-[0.28em] text-inksoft">
                  {s.en}
                </p>
                <p className="mt-3 font-serif text-[14.5px] leading-[1.75] text-inksoft">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="stamp-border grid gap-px border-2 border-ink bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.en} className="bg-cream px-4 py-5 text-center">
                <p className="font-deva text-lg text-ink">{f.de}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-inksoft">
                  {f.en.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
