import Reveal from "./Reveal";
import { Flower, FlowerLogo } from "./Flower";
import { BRAND, igLink, waLink } from "@/lib/config";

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
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-20">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            वर्गीकृत विज्ञापन — CLASSIFIEDS
          </p>
          <h2 className="mt-3 font-fraunces text-[clamp(1.9rem,4.5vw,3.2rem)] leading-tight text-ink">
            Small ads, big feelings
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSIFIEDS.map((c) => (
              <div key={c.head} className="stamp-border border-2 border-ink bg-cream p-4">
                <p className="border-b border-dashed border-ink/40 pb-2 font-mono text-[11px] font-bold tracking-[0.26em] text-riso">
                  {c.head}
                </p>
                <p className="mt-3 font-serif text-[13.5px] italic leading-[1.7] text-inksoft">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* the real order block */}
        <Reveal className="mt-14">
          <div className="relative border-2 border-ink bg-ink px-6 py-10 text-center text-paper md:px-12">
            <p className="font-mono text-[10px] tracking-[0.3em] text-sunflower">
              ORDER THE OLD WAY — बस बोल दो
            </p>
            <h3 className="mt-3 font-fraunces text-[clamp(1.8rem,4.2vw,2.8rem)] leading-tight">
              Just say the word. She wraps it herself.
            </h3>
            <p className="mx-auto mt-4 max-w-xl font-serif text-[14.5px] italic leading-[1.8] text-paper/80">
              No payment gateway, no fake countdown timers. Pick your phool, send
              the order on WhatsApp, and she confirms the price and the postage
              before a single rupee moves.{" "}
              <span className="font-gur not-italic text-paper">
                ਤੁਹਾਡੇ ਘਰ ਦੀ ਦੇਹਰੀ ਤੱਕ।
              </span>
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/shop"
                className="stamp-border border-paper bg-sunflower px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-ink transition-transform hover:-rotate-1"
              >
                BROWSE THE GULDASTA →
              </a>
              <a
                href={waLink(
                  "Namaste Bloody Phool! I would like to order a bouquet. Please tell me what is in the guldasta this week.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="stamp-border border-paper px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:rotate-1"
              >
                WHATSAPP — बोल दो
              </a>
              <a
                href={igLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rule font-mono text-[10px] font-bold tracking-[0.2em] text-paper/80 transition-colors hover:text-sunflower"
              >
                INSTAGRAM
              </a>
            </div>
            <p className="mt-4 font-mono text-[8.5px] tracking-[0.16em] text-paper/50">
              * WHATSAPP NUMBER AND INSTAGRAM HANDLE ARE PLACEHOLDERS UNTIL THE OFFICIAL ONES GO LIVE
            </p>

            <div
              className="pointer-events-none absolute inset-x-0 -bottom-5 flex justify-center gap-10 text-sunflower"
              aria-hidden="true"
            >
              <Flower className="h-10 w-10 animate-sway" holeColor="var(--color-ink)" />
              <Flower className="h-6 w-6 animate-sway text-crimson" holeColor="var(--color-ink)" />
              <Flower className="h-10 w-10 animate-sway text-lilac" holeColor="var(--color-ink)" />
            </div>
          </div>
        </Reveal>

        {/* the brand wall photo + bottom masthead */}
        <div className="mt-20 grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="tape stamp-border relative mx-auto max-w-[300px] rotate-1 border-2 border-ink bg-cream p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-wall.webp"
                alt="The Bloody Phool wordmark painted on a green wall with flowers around it — “Bloody! फूल, made for the phuls”"
                className="block w-full object-cover"
              />
              <p className="mt-2 text-center font-mono text-[8.5px] tracking-[0.16em] text-inksoft">
                THE BRAND WALL — GREEN, WITH FLOWERS
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="text-center md:text-left">
              <FlowerLogo
                className="!text-[clamp(2.2rem,4vw,3.2rem)]"
                tone="var(--color-ink)"
              />
              <p className="mt-4 max-w-md font-serif text-[14.5px] italic leading-[1.8] text-inksoft">
                Made in the Himalayan foothills, from recycled plastic fibre.
                Bent by hand, wrapped in newsprint, tied with a red ribbon.
              </p>
              <p className="mt-3 font-deva text-[15px] text-ink">
                दिल से बना · ਦਿਲ ਨਾਲ ਬਣੀ · made in Uttarakhand
              </p>
              <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] font-bold tracking-[0.18em] text-inksoft">
                <a href="/shop" className="rule hover:text-riso">
                  SHOP
                </a>
                <a href="/phool-dei" className="rule hover:text-riso">
                  PHOOL DEI
                </a>
                <a href="/craft" className="rule hover:text-riso">
                  CRAFT
                </a>
                <a href="/checkout" className="rule hover:text-riso">
                  CHECKOUT
                </a>
                <a href={BRAND.domain} className="rule hover:text-riso">
                  BLOODYPHUL.COM
                </a>
              </nav>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-ink/25 pt-6 text-center">
          <p className="font-mono text-[9px] tracking-[0.22em] text-inksoft">
            © {new Date().getFullYear()} BLOODY PHOOL · अंक №02 · PHOOL, NOT FOOLS ·
            30°43′N 79°36′E
          </p>
        </div>
      </div>
    </footer>
  );
}
