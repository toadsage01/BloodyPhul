import Reveal from "./Reveal";
import Stamp from "./Stamp";

const FACTS = [
  {
    k: "WHEN",
    v: "Chaitra Sankranti — the first day of Chaitra, mid-March, the start of spring",
  },
  {
    k: "RITUAL",
    v: "Girls walk before dawn, scattering flowers, rice and jaggery on every threshold",
  },
  { k: "DEI MEANS", v: "The threshold — the step where blessings land" },
  { k: "THE FLOWERS", v: "Buransh, pyuli and every spring bloom the mountain offers" },
];

/** Phool Dei — the festival that started it all, folded into the site as its origin story. */
export default function PhoolDeiBand() {
  return (
    <section id="phooldei" className="relative overflow-hidden bg-sage text-ink">
      <div className="halftone pointer-events-none absolute inset-0 text-ink/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-ink/75">
            FIELD NOTES — THE ORIGIN STORY
          </p>
          <h2 className="mt-3 font-fraunces text-[clamp(2.4rem,6.5vw,4.4rem)] leading-[0.95] text-ink">
            फूलदेई <span className="font-groovy text-[0.72em] text-crimson">· Phool Dei</span>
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
                alt="A vintage travel poster: Himalayan peaks, a stone hut, flower-covered steps, titled Phooldei — the festival of giving flowers"
                className="block w-full object-cover"
              />
              <p className="mt-3 font-mono text-[9.5px] tracking-[0.16em] text-inksoft">
                THE POSTER SHE LIKED — NOW THE BRAND&apos;S OWN MYTH
              </p>
            </div>
            <Stamp
              className="absolute -bottom-8 -right-4 h-28 w-28 text-crimson md:-right-10"
              centerLabel="देहरी"
            />
          </Reveal>

          <Reveal delay={110}>
            <div className="stamp-border border-2 border-ink bg-cream/95 p-6 md:p-8">
              <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-riso">
                THE SONG THE GIRLS SING
              </p>
              <p className="mt-4 font-deva text-[1.5rem] leading-[1.7] text-ink">
                फूल देई, छम्मा देई —
                <br />
                देहरी पर फूल, देहरी पर शुभकामना।
              </p>
              <p className="mt-4 border-t border-dashed border-ink/40 pt-4 font-serif text-[14.5px] italic leading-[1.8] text-inksoft">
                “Flowers on the threshold, blessings on the threshold.” The
                refrain every Himalayan child knows before they know their own
                name. The rest of the verse changes village to village — the
                blessing never does.
              </p>
              <p className="mt-3 font-gur text-[13px] text-inksoft">
                ਪੰਜਾਬ ਦੇ phul vi ohne hi bolde han — ਹਰ ਘਰ ਦੀ ਦੇਹਰੀ ਫੁੱਲਾਂ ਨਾਲ ਭਰੀ।
              </p>
            </div>

            <div className="mt-6 grid gap-px border-2 border-ink/70 bg-ink/20 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="bg-cream/95 p-4 font-mono text-[10.5px] leading-[1.7] tracking-[0.06em] text-inksoft"
                >
                  <span className="font-bold tracking-[0.2em] text-riso">{f.k}</span>
                  <br />
                  {f.v}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <p className="font-serif text-[15.5px] leading-[1.8] text-ink">
                Here is the vision, finally:{" "}
                <em>Bloody Phool is Phool Dei that lasts all twelve months.</em>{" "}
                The festival gives flowers to a threshold and moves on; we make
                flowers that stay. Every mid-March we pack{" "}
                <span className="font-bold">THE PHOOLDEI EDIT</span> — a
                guldasta with rice and gur tied in, made for leaving on the doors
                you love.
              </p>
              <a
                href="/phool-dei"
                className="mt-6 inline-block stamp-border bg-ink px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:rotate-1"
              >
                READ THE FULL STORY →
              </a>
              <p className="mt-3 font-mono text-[9.5px] tracking-[0.18em] text-ink/70">
                DROP OPENS EVERY CHAITRA SANKRANTI · LIMITED BY HAND, OBVIOUSLY
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
