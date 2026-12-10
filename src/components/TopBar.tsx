"use client";

import { useEffect, useState } from "react";
import { useUi } from "./UiProvider";
import FlowerGlyph from "./FlowerGlyph";
import MenuOverlay from "./MenuOverlay";

/** Slim wordplay ticker + the brand bar. */
export default function TopBar({ wordplays }: { wordplays: string[] }) {
  const { menuOpen, setMenuOpen } = useUi();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = wordplays.length ? wordplays : ["Phool, not fools.", "फूल है, fool नहीं।"];

  return (
    <>
      <div className="ticker" aria-hidden="true">
        <div className="flex h-full w-max animate-marquee items-center gap-6 pr-6">
          {[...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-6 whitespace-nowrap">
              {w}
              <span className="text-sunflower">✿</span>
            </span>
          ))}
        </div>
      </div>

      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <a
          href="/"
          className="flex items-center gap-1 font-display text-[22px] font-extrabold lowercase leading-none tracking-tight text-ink"
          aria-label="Bloody Phool — home"
        >
          bl
          <FlowerGlyph type="sunflower" size={17} className="mx-0.5 inline-block" />
          dyphul
        </a>

        <div className="flex items-center gap-3">
          <a
            href="/shop"
            className="hidden rounded-full border border-ink/20 bg-white/50 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:border-ink sm:block"
          >
            Shop all ten
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Menu"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  menuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-[1.5px] w-full bg-ink transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <MenuOverlay />
    </>
  );
}
