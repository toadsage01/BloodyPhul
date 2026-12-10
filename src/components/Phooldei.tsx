import Reveal from "./Reveal";
import Stamp from "./Stamp";

/** Phool Dei — the festival that started it all, folded into the site as its origin story. */
export default function Phooldei() {
  return (
    <section id="phooldei" className="relative overflow-hidden bg-sage text-ink">
      <div className="halftone pointer-events-none absolute inset-0 text-ink/25" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/80">
            FIELD NOTES — THE ORIGIN STORY
          </p>
          <h2 className="mt-3 font-groovy text-[clamp(2.6rem,7vw,4.6rem)] leading-none text-ink">
            फूलदेई
          </h2>
          <p className="mt-2 font-serif text-lg italic text-ink/85">
            — the festival of giving flowers —
          </p>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="relative">
            <div className="tape stamp-border relative mx-auto max-w-[440px] -rotate-1 border-2 border-ink bg-cream p-3 text-ink shadow-[6px_8px_0_rgba(36,30,22,0.2)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/poster-phooldei.webp"
                alt="Phooldei poster: Himalayan meadow with the title PHOOLDEI — the festival of giving flowers"
                className="block w-full object-cover"
              />
              <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-inksoft">
                THE POSTER SHE LIKED — NOW THE BRAND&apos;S OWN MYTH
              </p>
            </div>
            <Stamp
              className="absolute -bottom-8 -right-4 h-28 w-28 text-crimson md:-right-10"
              text="PHOOL DEI · CHAMMA DEI • देहरी पर फूल • "
              centerLabel="देहरी"
            />
          </Reveal>

          <Reveal delay={110}>
            {/* the folk song */}
            <div className="stamp-border border-2 border-ink bg-cream/90 p-6 md:p-8">
              <p className="font-mono text-[10.5px] tracking-[0.25em] text-riso">
                THE SONG THE GIRLS SING
              </p>
              <p className="mt-4 font-deva text-[1.35rem] leading-[1.75] text-ink">
                फूल देई, छम्मा देई,
                <br />
                देने वाले तेरी उमरा बड़ी,
                <br />
                आया चैता नौलो महीना,
                <br />
                आज के दिन गुर खाना।
              </p>
              <p className="mt-4 border-t border-dashed border-ink/40 pt-4 font-serif text-[14.5px] italic leading-[1.8] text-inksoft">
                &ldquo;Flowers on the threshold, bless this threshold — long life
                to those who give. Chaitra has come, the new month; today is the
                day we eat jaggery.&rdquo;
              </p>
              <p className="mt-3 font-gur text-[13px] text-inksoft">
                ਪੰਜਾਬ ਦੇ phul vi ohne hi bolde han — ਹਰ ਘਰ ਦੀ ਦੇਹਰੀ ਫੁੱਲਾਂ ਨਾਲ ਭਰੀ।
              </p>
            </div>

            {/* ritual facts */}
            <div className="mt-6 grid gap-px border-2 border-ink/70 bg-ink/20 sm:grid-cols-2">
              {[
                {
                  k: "WHEN",
                  v: "Chaitra Sankranti — mid-March, first day of spring",
                },
                {
                  k: "RITUAL",
                  v: "Girls walk before dawn, scattering flowers, rice & gur on every doorstep",
                },
                { k: "DEI MEANS", v: "The threshold — the step where blessings land" },
                {
                  k: "THE FLOWERS",
                  v: "Buransh, fyoli & every spring bloom the mountain offers",
                },
              ].map((f) => (
                <div key={f.k} className="bg-cream/95 p-4 font-mono text-[11px] leading-[1.7] tracking-[0.08em] text-inksoft">
                  <span className="font-bold tracking-[0.2em] text-riso">{f.k}</span>
                  <br />
                  {f.v}
                </div>
              ))}
            </div>

            {/* why it matters + capsule */}
            <div className="mt-6">
              <p className="font-serif text-[15.5px] leading-[1.8] text-ink">
                Here is the vision, finally:{" "}
                <em>
                  Bloody Phool is Phool Dei that lasts all twelve months.
                </em>{" "}
                The festival gives flowers to a threshold and moves on; we make
                flowers that stay. Every mid-March we pack{" "}
                <span className="font-bold">THE PHOOLDEI EDIT</span> — a special
                guldasta with rice and gur tied in, made for leaving on the
                doors you love.
              </p>
              <a
                href="#order"
                className="mt-6 inline-block stamp-border bg-ink px-6 py-3 font-mono text-[12px] font-bold tracking-[0.2em] text-paper transition-transform hover:rotate-1"
              >
                THE PHOOLDEI EDIT — JOIN THE LIST →
              </a>
              <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-ink/70">
                DROP OPENS EVERY CHAITRA SANKRANTI · LIMITED BY HAND, OBVIOUSLY
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
