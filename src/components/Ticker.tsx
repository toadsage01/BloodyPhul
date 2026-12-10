import { Flower } from "./Flower";
import { TICKER_WORDS } from "@/lib/products";

/** Multilingual marquee: four languages of "flower" rolling across the page. */
export default function Ticker() {
  const words = [...TICKER_WORDS, ...TICKER_WORDS];
  return (
    <div
      className="overflow-hidden border-b border-ink/25 bg-paper2 py-3"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center gap-7 pr-7">
        {words.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-7 whitespace-nowrap font-mono text-[11px] tracking-[0.3em] text-inksoft"
          >
            <span>{w.en}</span>
            <span className={w.native.charCodeAt(0) > 0x0a00 ? "font-gur text-[13px] tracking-normal" : "font-deva text-[13px] tracking-normal"}>
              {w.native}
            </span>
            <Flower className="h-3.5 w-3.5 text-riso" holeColor="var(--color-paper2)" />
          </span>
        ))}
      </div>
    </div>
  );
}
