import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Stamp from "@/components/Stamp";
import FieldHud from "@/components/FieldHud";
import PhoolDeiWaitlist from "@/components/PhoolDeiWaitlist";

export const metadata: Metadata = {
  title: "Phool Dei — the festival of giving flowers",
  description:
    "The Himalayan spring festival that started Bloody Phool: Chaitra Sankranti, flowers on every threshold, and a bouquet that stays. Join the Phool Dei Edit.",
};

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

const STEPS = [
  {
    n: "01",
    t: "Gather before dawn",
    d: "The girls are on the hillside before five, filling baskets and dupatta-corners with buransh and whatever else the mountain is wearing this week.",
  },
  {
    n: "02",
    t: "Scatter on the threshold",
    d: "Flowers, raw rice and jaggery land on every doorstep in the lane — the dei, the raised step where a household meets the world.",
  },
  {
    n: "03",
    t: "Take the blessing",
    d: "A verse is sung, the senior woman of the house answers with gur, rice, a pua, or a few rupees. By eight the lane is finished and everyone goes home to eat.",
  },
];

/** The full Phool Dei editorial — the landing page she liked, now a real page. */
export default function PhoolDeiPage() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />

      {/* hero panorama */}
      <section className="relative">
        <div className="relative h-[72vh] min-h-[540px] max-h-[860px] overflow-hidden bg-paper2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-valley.webp"
            alt="A Himalayan meadow in spring with red poppies, blue cornflowers, a stone hut and snow peaks"
            className="absolute inset-0 h-full w-full animate-kenburns object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(246,239,223,0.9) 0%, rgba(246,239,223,0.45) 38%, rgba(246,239,223,0.08) 62%, rgba(246,239,223,0.55) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="absolute left-4 top-[12%] max-w-[760px] pr-4 sm:left-8 sm:top-[14%]">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              THE HIMALAYAN GIFT EDIT — BLOOM APR–MAY · PEAK MID-APRIL
            </p>
            <h1 className="mt-3 font-fraunces text-[clamp(3.2rem,10vw,7.4rem)] leading-[0.88] tracking-[-0.02em] text-ink">
              PHOOLDEI
            </h1>
            <p className="mt-2 font-serif text-[clamp(1.05rem,2.4vw,1.6rem)] italic text-ink/85">
              — the festival of giving flowers —
            </p>
            <p className="mt-1 font-groovy text-[clamp(1.6rem,4vw,2.6rem)] leading-none text-crimson">
              फूलदेई
            </p>
            <p className="mt-4 max-w-[440px] font-serif text-[15px] leading-[1.75] text-inksoft md:text-[16px]">
              Once a year, in mid-March, the hills give flowers to every doorstep
              in the village. Bloody Phool is that idea, twelve months long: a
              flower for the threshold that never drops.
            </p>
          </div>

          <div className="absolute right-4 top-[13%] hidden max-w-[200px] lg:block xl:right-10">
            <div className="border border-ink/25 bg-paper/85 p-3 backdrop-blur-[1px]">
              <FieldHud
                align="right"
                rows={[
                  { label: "STATE", lines: ["UTTARAKHAND · INDIA"] },
                  { label: "SEASON", lines: ["SPRING — CHAITRA"] },
                  { label: "PEAK", lines: ["MID-MARCH"] },
                ]}
              />
            </div>
          </div>

          <div className="absolute bottom-[96px] left-4 hidden max-w-[200px] lg:block xl:left-10">
            <div className="border border-ink/25 bg-paper/85 p-3 backdrop-blur-[1px]">
              <FieldHud
                rows={[
                  { label: "COORDINATES", lines: ["30°43′N · 79°36′E"] },
                  { label: "ELEVATION", lines: ["3,600 M"] },
                  { label: "WEATHER", lines: ["12°C · CLEAR"] },
                ]}
              />
            </div>
          </div>

          <Stamp
            className="absolute bottom-10 right-4 hidden h-24 w-24 text-riso md:block lg:right-10"
            centerLabel="देहरी"
          />

          <div className="absolute inset-x-0 bottom-3 flex justify-between px-4 font-mono text-[9px] tracking-[0.28em] text-inksoft sm:px-8">
            <span>FIELD NOTES — THE HIMALAYAN GIFT EDIT</span>
            <span className="hidden sm:block">PHOOL DEI · CHAMMA DEI</span>
          </div>
        </div>
      </section>

      {/* song + poster + facts */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="relative">
            <div className="tape stamp-border relative mx-auto max-w-[460px] -rotate-1 border-2 border-ink bg-cream p-3 shadow-[6px_8px_0_rgba(36,30,22,0.18)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/poster-phooldei.webp"
                alt="A vintage travel poster: Himalayan peaks, a stone hut and flower-covered stone steps, titled Phooldei"
                className="block w-full object-cover"
              />
              <p className="mt-3 font-mono text-[9.5px] tracking-[0.16em] text-inksoft">
                THE POSTER SHE LIKED — THE ONE THAT STARTED THE BRAND MYTH
              </p>
            </div>
            <Stamp
              className="absolute -bottom-8 -right-4 h-28 w-28 text-crimson md:-right-10"
              centerLabel="देहरी"
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="stamp-border border-2 border-ink bg-cream p-6 md:p-8">
              <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-riso">
                THE SONG THE GIRLS SING
              </p>
              <p className="mt-4 font-deva text-[1.6rem] leading-[1.7] text-ink">
                फूल देई, छम्मा देई —
                <br />
                देहरी पर फूल, देहरी पर शुभकामना।
              </p>
              <p className="mt-4 border-t border-dashed border-ink/40 pt-4 font-serif text-[14.5px] italic leading-[1.8] text-inksoft">
                “Flowers on the threshold, blessings on the threshold.” The
                refrain every Himalayan child knows before their own name. The
                verses change from village to village; the blessing never does.
              </p>
              <p className="mt-3 font-gur text-[13px] text-inksoft">
                ਪੰਜਾਬ ਦੇ phul vi ohne hi bolde han — ਹਰ ਘਰ ਦੀ ਦੇਹਰੀ ਫੁੱਲਾਂ ਨਾਲ ਭਰੀ।
              </p>
            </div>

            <div className="mt-6 grid gap-px border-2 border-ink/70 bg-ink/15 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="bg-cream p-4 font-mono text-[10.5px] leading-[1.7] tracking-[0.06em] text-inksoft"
                >
                  <span className="font-bold tracking-[0.2em] text-riso">{f.k}</span>
                  <br />
                  {f.v}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* the three steps */}
      <section className="border-y-2 border-ink/70 bg-paper2">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-20">
          <Reveal className="mb-10 text-center">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              HOW TO PHOOL DEI — तीन बातें
            </p>
            <h2 className="mt-3 font-fraunces text-[clamp(1.9rem,4.6vw,3.2rem)] leading-tight text-ink">
              Gather, scatter, take the blessing
            </h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="h-full border-t-2 border-ink pt-4">
                  <span className="font-fraunces text-5xl text-ink/15">{s.n}</span>
                  <h3 className="mt-1 font-fraunces text-[1.5rem] leading-tight text-ink">
                    {s.t}
                  </h3>
                  <p className="mt-2 font-serif text-[14.5px] leading-[1.75] text-inksoft">
                    {s.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <p className="mx-auto max-w-2xl font-serif text-[15.5px] italic leading-[1.8] text-inksoft">
              The festival gives flowers to a threshold and moves on. We make the
              flower that stays — so the threshold keeps its blessing all year.
            </p>
          </Reveal>
        </div>
      </section>

      {/* the edit + waitlist */}
      <section id="phooldei-edit" className="relative overflow-hidden bg-sage">
        <div className="halftone pointer-events-none absolute inset-0 text-ink/20" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-ink/75">
                THE PHOOLDEI EDIT — SEASONAL CAPSULE
              </p>
              <h2 className="mt-3 font-fraunces text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.02] text-ink">
                Flowers for the door you love.
              </h2>
              <p className="mt-4 max-w-xl font-serif text-[15.5px] leading-[1.8] text-ink">
                Every Chaitra we pack a limited guldasta the way the festival
                does it: spring blooms tied with rice and gur, wrapped in
                newsprint, stamped with luck. Made for leaving on a doorstep —
                yours, your mother&apos;s, or the friend who needs it most.
              </p>
              <ul className="mt-5 space-y-2 font-mono text-[10.5px] tracking-[0.12em] text-inksoft">
                <li>— A hand-tied spring guldasta, six to nine stems</li>
                <li>— Rice and jaggery tied in with red ribbon</li>
                <li>— A printed Phool Dei note, ready to leave on the step</li>
                <li>— Limited by two hands; the list closes when they do</li>
              </ul>
              <div className="tape stamp-border relative mt-8 w-full max-w-[330px] -rotate-1 border-2 border-ink bg-cream p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/capsule-phooldei.webp"
                  alt="A vintage illustrated poster of a stone hut with flower-covered steps, titled Phooldei — the festival of giving flowers"
                  className="block w-full object-cover"
                />
                <p className="mt-2 text-center font-mono text-[8.5px] tracking-[0.14em] text-inksoft">
                  THE CAPSULE — CHAITRA DROP
                </p>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:pt-10">
              <PhoolDeiWaitlist />
            </Reveal>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
