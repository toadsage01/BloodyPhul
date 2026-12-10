"use client";

import { useEffect } from "react";
import { useUi } from "./UiProvider";
import FlowerGlyph, { type FlowerType } from "./FlowerGlyph";
import { BRAND, igLink, waLink } from "@/lib/config";

const NAV = [
  { label: "The gardens", href: "/", deva: "बाग़" },
  { label: "Shop all ten", href: "/shop", deva: "दुकान" },
  { label: "WhatsApp us", href: waLink("Namaste Bloody Phool! I want a bouquet."), external: true, deva: "बोल दो" },
];

export default function MenuOverlay() {
  const { menuOpen, setMenuOpen, cursor, setCursor } = useUi();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  if (!menuOpen) return null;

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.32em] text-muted uppercase">
            Bloody Phool — फूल है, fool नहीं
          </p>
          <nav className="mt-8 flex flex-col gap-2">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                target={n.external ? "_blank" : undefined}
                rel={n.external ? "noopener noreferrer" : undefined}
                className="menu-link text-ink"
                onClick={() => !n.external && setMenuOpen(false)}
              >
                {n.label}
                <span className="ml-4 font-deva text-[0.32em] font-medium tracking-normal text-muted">
                  {n.deva}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-10 grid gap-1.5 font-mono text-[10px] tracking-[0.14em] text-muted">
            <p>Hand-bent from recycled plastic fibre.</p>
            <p>Made in Uttarakhand · wrapped in newsprint.</p>
            <p className="text-ink">Phool, not fools — since Chaitra.</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5 text-[10px] font-semibold tracking-[0.18em] uppercase">
          <a href={igLink()} target="_blank" rel="noopener noreferrer" className="hover:text-crimson">
            Instagram
          </a>
          <a href="/admin" className="hover:text-crimson">
            Admin
          </a>
          <span className="text-muted">{BRAND.domain.replace("https://", "")}</span>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-10">
        <div className="flex justify-end">
          <button
            onClick={() => setMenuOpen(false)}
            className="menu-button"
            aria-label="Close menu"
          >
            <span className="relative block h-3 w-5 rotate-45" aria-hidden="true">
              <span className="absolute left-0 top-[5px] h-[1.5px] w-full bg-ink" />
            </span>
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-muted uppercase">
            Your cursor — फूल चुनो
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["sunflower", "jasmine", "lily"] as FlowerType[]).map((c) => (
              <button
                key={c}
                onClick={() => setCursor(c)}
                aria-pressed={cursor === c}
                className={`cursor-card ${cursor === c ? "is-active" : ""}`}
              >
                <FlowerGlyph type={c} size={30} />
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase">
                  {c}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 max-w-xs text-[11.5px] leading-relaxed text-muted">
            The cursor is a flower now. Sunflower, jasmine or lily — she follows
            the hand that picks her.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white/60 p-5">
          <p className="font-deva text-[20px] text-ink">सदा बहार</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
            Always in bloom. No water, no wilting, no goodbye — a bouquet with a
            lifetime warranty against murjhapan.
          </p>
        </div>
      </div>
    </div>
  );
}
