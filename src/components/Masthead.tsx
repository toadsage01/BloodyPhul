"use client";

import { useCart } from "@/lib/cart-context";
import { useVoice } from "./VoiceProvider";
import { LOCALES } from "@/lib/voice";
import { FlowerLogo } from "./Flower";

/** Sticky field-notes bar + the big masthead wordmark. */
export default function Masthead() {
  const cart = useCart();
  const { locale, setLocale, t } = useVoice();

  return (
    <header className="relative z-40">
      <div className="sticky top-0 z-50 border-b border-ink/25 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <nav className="hidden items-center gap-6 sm:flex" aria-label="primary">
            <a
              href="/shop"
              className="rule font-mono text-[10.5px] font-bold tracking-[0.24em] text-ink transition-colors hover:text-riso"
            >
              {t("nav.shop")}
            </a>
            <a
              href="/phool-dei"
              className="rule font-mono text-[10.5px] font-bold tracking-[0.24em] text-ink transition-colors hover:text-riso"
            >
              {t("nav.phooldei")}
            </a>
            <a
              href="/craft"
              className="rule font-mono text-[10.5px] font-bold tracking-[0.24em] text-ink transition-colors hover:text-riso"
            >
              {t("nav.craft")}
            </a>
          </nav>

          <a
            href="/"
            className="font-mono text-[10px] font-bold tracking-[0.22em] text-ink sm:hidden"
          >
            BL✿✿DY फूल
          </a>

          <div
            className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-inksoft md:flex"
            aria-hidden="true"
          >
            N
            <svg viewBox="0 0 90 10" className="h-2.5 w-16 text-inksoft">
              <line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" strokeWidth="1" />
              <polygon points="90,5 82,2 82,8" fill="currentColor" />
            </svg>
            E
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="hidden items-center gap-0 border border-ink/30 bg-paper2 p-0.5 sm:flex"
              role="group"
              aria-label="voice"
            >
              {LOCALES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLocale(l.code)}
                  aria-pressed={locale === l.code}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em] transition-colors ${
                    locale === l.code
                      ? "bg-ink text-paper"
                      : "text-inksoft hover:text-ink"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => cart.setOpen(true)}
              className="relative stamp-border bg-ink px-3 py-1.5 font-mono text-[10.5px] font-bold tracking-[0.16em] text-paper transition-transform hover:-rotate-1"
              aria-label={`Open basket, ${cart.count} items`}
            >
              {t("nav.basket")} ({cart.count})
            </button>
          </div>
        </div>

        {/* mobile nav row */}
        <div className="flex gap-5 overflow-x-auto border-t border-ink/15 px-4 py-1.5 font-mono text-[9.5px] font-bold tracking-[0.2em] text-inksoft sm:hidden">
          <a href="/shop" className="whitespace-nowrap">
            {t("nav.shop")}
          </a>
          <a href="/phool-dei" className="whitespace-nowrap">
            {t("nav.phooldei")}
          </a>
          <a href="/craft" className="whitespace-nowrap">
            {t("nav.craft")}
          </a>
          <a href="/checkout" className="whitespace-nowrap">
            {t("cart.checkout")}
          </a>
        </div>
      </div>

      {/* masthead wordmark */}
      <div className="relative mx-auto max-w-6xl px-4 pb-5 pt-8 text-center sm:px-8 md:pt-10">
        <svg
          viewBox="0 0 320 90"
          className="pointer-events-none absolute left-1/2 top-1 h-14 w-64 -translate-x-1/2 text-inksoft md:h-16 md:w-80"
          aria-hidden="true"
        >
          <defs>
            <path id="arc-top" d="M 30,86 A 150,150 0 0 1 290,86" fill="none" />
          </defs>
          <text
            fontSize="12.5"
            letterSpacing="6"
            fill="currentColor"
            style={{ fontFamily: "var(--font-courier), monospace", fontWeight: 700 }}
          >
            <textPath href="#arc-top" startOffset="50%" textAnchor="middle">
              MADE FOR THE PHULS
            </textPath>
          </text>
        </svg>
        <a href="/" aria-label="Bloody Phool — home">
          <FlowerLogo
            className="mx-auto !text-[clamp(2.7rem,7.5vw,5.6rem)]"
            tone="var(--color-ink)"
            holeColor="var(--color-paper)"
          />
        </a>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-y-2 border-ink/70 py-2 text-center font-mono text-[9.5px] tracking-[0.16em] text-inksoft md:text-[10.5px]">
          <span className="font-bold text-riso">अंक №02</span>
          <span aria-hidden="true">✿</span>
          <span>CHAITRA SANKRANTI SPECIAL</span>
          <span aria-hidden="true">✿</span>
          <span className="font-deva">फूल जो मुरझाएँ नहीं EDITION</span>
          <span aria-hidden="true">✿</span>
          <span>RATE: EK MUSKURAHAT</span>
        </div>
      </div>
    </header>
  );
}
