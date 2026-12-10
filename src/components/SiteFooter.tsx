import Reveal from "./Reveal";
import { Flower, FlowerLogo } from "./Flower";

const CLASSIFIEDS = [
  {
    head: "WANTED",
    body: "एक घर जो कभी grey न हो। Reward: ek guldasta, delivered to the door.",
  },
  {
    head: "FOR SALE",
    body: "Sunshine, bundled. Sunshine, bundled. Sunshine, bundled — rate: ek muskurahat.",
  },
  {
    head: "LOST",
    body: "घमंड, आख़िरी बार एक sunflower के पास देखा गया। Agar mila to wapas mat lana.",
  },
  {
    head: "FOUND",
    body: "Forever, near a threshold. Owner may collect — ਫੁੱਲਾਂ ਦੇ ਨਾਲ।",
  },
];

/** Classifieds footer: jokes that sell, plus the real order section. */
export default function SiteFooter() {
  return (
    <footer id="order" className="border-t-2 border-ink/70 bg-paper2">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-riso">
            वर्गीकृत विज्ञापन — CLASSIFIEDS
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)]">
            Small ads, big feelings
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSIFIEDS.map((c) => (
              <div
                key={c.head}
                className="stamp-border border-2 border-ink bg-cream p-4"
              >
                <p className="border-b border-dashed border-ink/40 pb-2 font-mono text-[12px] font-bold tracking-[0.28em] text-riso">
                  {c.head}
                </p>
                <p className="mt-3 font-serif text-[14px] italic leading-[1.7] text-inksoft">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* the real order block */}
        <Reveal className="mt-16">
          <div className="relative border-2 border-ink bg-ink px-6 py-10 text-center text-paper md:px-12">
            <p className="font-mono text-[11px] tracking-[0.3em] text-sunflower">
              ORDER THE OLD WAY
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,3rem)] leading-tight">
              बस बोल दो — just say the word.
            </h3>
            <p className="mx-auto mt-4 max-w-xl font-serif text-[15px] italic leading-[1.8] text-paper/80">
              No cart, no checkout queue. Tell her which phool, which colour,
              which mood — she bends it, wraps it in newspaper and ties the red
              ribbon herself. {" "}
              <span className="font-gur not-italic text-paper">
                ਤੁਹਾਡੇ ਘਰ ਦੀ ਦੇਹਰੀ ਤੱਕ।
              </span>
            </p>

            {/* PLACEHOLDERS: WhatsApp number + Instagram handle — owner to fill */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="stamp-border border-paper bg-sunflower px-6 py-3 font-mono text-[12px] font-bold tracking-[0.2em] text-ink transition-transform hover:-rotate-1"
              >
                WHATSAPP — बोल दो →
              </a>
              <a
                href="https://instagram.com/bloody.phool"
                target="_blank"
                rel="noopener noreferrer"
                className="stamp-border border-paper px-6 py-3 font-mono text-[12px] font-bold tracking-[0.2em] text-paper transition-transform hover:rotate-1"
              >
                INSTAGRAM DM
              </a>
            </div>
            <p className="mt-4 font-mono text-[9.5px] tracking-[0.16em] text-paper/50">
              * NUMBERS &amp; HANDLES ARE PLACEHOLDERS UNTIL THE OFFICIAL ONES GO LIVE
            </p>

            <div className="pointer-events-none absolute inset-x-0 -bottom-5 flex justify-center gap-10 text-sunflower" aria-hidden="true">
              <Flower className="h-10 w-10 animate-sway" holeColor="var(--color-ink)" />
              <Flower className="h-6 w-6 animate-sway text-crimson" holeColor="var(--color-ink)" />
              <Flower className="h-10 w-10 animate-sway text-lilac" holeColor="var(--color-ink)" />
            </div>
          </div>
        </Reveal>

        {/* bottom masthead */}
        <div className="mt-20 flex flex-col items-center gap-4 text-center">
          <FlowerLogo className="!text-[2.6rem]" tone="var(--color-ink)" />
          <svg viewBox="0 0 260 60" className="h-10 w-52 text-inksoft" aria-hidden="true">
            <defs>
              <path id="arc-bottom" d="M 20,54 A 120,120 0 0 1 240,54" fill="none" />
            </defs>
            <text
              fontSize="11"
              letterSpacing="4"
              fill="currentColor"
              style={{ fontFamily: "var(--font-courier), monospace", fontWeight: 700 }}
            >
              <textPath href="#arc-bottom" startOffset="50%" textAnchor="middle">
                MADE FOR THE PHULS
              </textPath>
            </text>
          </svg>
          <p className="font-deva text-[15px] italic text-inksoft">
            दिल से बना · ਦਿਲ ਨਾਲ ਬਣੀ · made in Uttarakhand
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-inksoft">
            © {new Date().getFullYear()} BLOODY PHOOL · ANK №01 · PHOOL, NOT FOOLS
          </p>
        </div>
      </div>
    </footer>
  );
}
