import { Flower } from "./Flower";
import { TICKER_WORDS } from "@/lib/products";

/** Multilingual marquee: the word for flower rolling through four homes. */
export default function Ticker() {
  const words = [...TICKER_WORDS, ...TICKER_WORDS];
  return (
    <div
      className="overflow-hidden border-b border-ink/25 bg-paper2 py-2.5"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center gap-7 pr-7">
        {words.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-7 whitespace-nowrap font-mono text-[10.5px] tracking-[0.28em] text-inksoft"
          >
            <span>{w.en}</span>
            <span
              className={`text-[13px] tracking-normal ${
                w.script === "gur" ? "font-gur" : "font-groovy"
              }`}
            >
              {w.native}
            </span>
            <Flower className="h-3.5 w-3.5 text-riso" holeColor="var(--color-paper2)" />
          </span>
        ))}
      </div>
    </div>
  );
}
