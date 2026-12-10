"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const WORDS = [
  { label: "ENGLISH", word: "PHOOL", cls: "font-fraunces italic", color: "text-riso" },
  { label: "हिन्दी", word: "फूल", cls: "font-groovy", color: "text-crimson" },
  { label: "ਪੰਜਾਬੀ", word: "ਫੁੱਲ", cls: "font-gur font-bold", color: "text-leaf" },
  { label: "गढ़वाली", word: "फूल", cls: "font-groovy", color: "text-sunflower" },
];

/** One flower, four homes — the word garden. Click a word, she answers. */
export default function WordGarden() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % WORDS.length), 2800);
    return () => clearInterval(id);
  }, [active]);

  return (
    <section className="border-y-2 border-ink/60 bg-paper2">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-8 md:py-20">
        <Reveal>
          <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
            THE WORD GARDEN — शब्दों का बगीचा
          </p>
          <p className="mt-2 font-serif text-[15px] italic text-inksoft">
            One flower. Four homes. Say it any way — she answers in kind.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-end justify-center gap-x-5 gap-y-6 sm:gap-x-8">
            {WORDS.map((w, i) => {
              const isActive = i === active;
              return (
                <button
                  key={w.label}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className="group flex flex-col items-center gap-2"
                >
                  <span
                    className={`${w.cls} ${w.color} leading-none transition-all duration-500 ${
                      isActive
                        ? "scale-100 opacity-100 text-[clamp(3rem,8vw,6.6rem)]"
                        : "scale-[0.55] opacity-40 text-[clamp(3rem,8vw,6.6rem)] group-hover:opacity-70"
                    }`}
                  >
                    {w.word}
                  </span>
                  <span
                    className={`font-mono text-[9px] tracking-[0.28em] transition-colors ${
                      isActive ? "text-ink" : "text-inksoft/60"
                    }`}
                  >
                    {w.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-8 font-mono text-[9px] tracking-[0.22em] text-inksoft">
            PHOOL · फूल · ਫੁੱਲ · फूल — SAME FLOWER, FOUR SPELLINGS · CLICK ONE
          </p>
        </Reveal>
      </div>
    </section>
  );
}
