"use client";

import { useCallback, useEffect, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/products";
import Reveal from "./Reveal";
import { Flower } from "./Flower";

/* PLACEHOLDER: WhatsApp number & Instagram handle are to be filled by the owner. */
const WA_NUMBER = "910000000000"; // TODO owner
const IG_HANDLE = "bloody.phool"; // TODO owner

const waLink = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const igLink = () => `https://instagram.com/${IG_HANDLE}`;

function EnquireButtons({ p }: { p: Product }) {
  const msg = `Namaste! I want to enquire about the ${p.name} (${p.hindi}) — guldasta n°${p.no}.`;
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      <a
        href={waLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className="stamp-border bg-leaf px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-cream transition-transform hover:-rotate-1"
      >
        WHATSAPP — बोल दो
      </a>
      <a
        href={igLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="stamp-border px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-ink transition-transform hover:rotate-1"
      >
        INSTAGRAM DM
      </a>
    </div>
  );
}

function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} quick view`}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-ink bg-paper p-5 shadow-[10px_12px_0_rgba(36,30,22,0.35)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="close"
          className="absolute right-4 top-4 font-mono text-xl font-bold text-ink hover:text-riso"
        >
          ✕
        </button>
        <div className="grid gap-6 sm:grid-cols-[0.9fr_1.1fr]">
          <div className="stamp-border border-2 border-ink bg-cream p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.photo}
              alt={p.alt}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.25em] text-riso">
              GULDASTA n°{p.no} — {p.badge}
            </p>
            <h3 className="mt-2 flex items-center gap-3 font-display text-4xl">
              {p.name}
              <span className="font-groovy text-3xl text-inksoft">{p.hindi}</span>
            </h3>
            <p className="mt-1 font-gur text-sm text-inksoft">{p.punjabi} · {p.botanical}</p>
            <p className="mt-3 font-serif text-[15.5px] italic leading-relaxed text-inksoft">
              “{p.tagline}”
            </p>
            <p className="mt-1 font-deva text-[15px] text-inksoft">{p.taglineDeva}</p>
            <p className="mt-4 font-serif text-[15px] leading-[1.8] text-inksoft">{p.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.variants.map((v) => (
                <span
                  key={v}
                  className="border border-ink/40 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-inksoft"
                >
                  {v.toUpperCase()}
                </span>
              ))}
            </div>
            {p.note && (
              <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-lilac">
                NOTE — {p.note.toUpperCase()}
              </p>
            )}
            <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-ink">
              RATE — <span className="font-bold text-riso">RATE PUCHHO, BOL DO</span>
              <span className="block text-[10px] tracking-normal text-inksoft">
                pricing is being finalised with the artist — enquire and she quotes you herself
              </span>
            </p>
            <EnquireButtons p={p} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Catalogue() {
  const [active, setActive] = useState<Product | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="guldasta" className="relative border-t-2 border-ink/70 bg-paper2">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="mb-12 text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-riso">
            THE CATALOGUE — माल नज़र करो
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.9rem)] leading-tight">
            The Guldasta Collection
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-[15.5px] italic leading-relaxed text-inksoft">
            Six blooms, currently in showcase. Each one is bent by hand, so no
            two are ever identical — like phool, like people.{" "}
            <span className="font-deva not-italic">
              एक-एक डंठल, एक-एक किस्सा।
            </span>
          </p>
        </Reveal>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90} className="group">
              <article
                className={`relative cursor-pointer transition-transform duration-300 group-hover:-translate-y-1.5 ${
                  i % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1"
                } group-hover:rotate-0`}
                onClick={() => setActive(p)}
                onKeyDown={(e) => e.key === "Enter" && setActive(p)}
                tabIndex={0}
                role="button"
                aria-label={`quick view ${p.name}`}
              >
                <div className="stamp-border relative border-2 border-ink bg-cream p-3 shadow-[5px_6px_0_rgba(36,30,22,0.12)]">
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.photo}
                      alt={p.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 bg-riso px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.18em] text-paper">
                      {p.badge}
                    </span>
                    {p.id === "gerbera" && (
                      <span className="absolute right-3 top-3 border border-ink bg-paper px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-inksoft">
                        RENDER
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="font-mono text-[10.5px] tracking-[0.25em] text-inksoft">
                      n°{p.no}
                    </span>
                    <span className="font-groovy text-[1.5rem] leading-none text-ink">
                      {p.hindi}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-[1.7rem] leading-tight text-ink">
                    {p.name}
                  </h3>
                  <p className="font-gur mt-0.5 text-[13px] text-inksoft">{p.punjabi}</p>
                  <p className="mt-3 font-serif text-[14.5px] italic leading-snug text-inksoft">
                    “{p.tagline}”
                  </p>
                  <p className="mt-4 flex items-center justify-between border-t border-dashed border-ink/40 pt-3 font-mono text-[10.5px] tracking-[0.2em] text-ink">
                    <span className="transition-colors group-hover:text-riso">
                      QUICK LOOK →
                    </span>
                    <span className="text-inksoft">RATE PUCHHO</span>
                  </p>
                </div>
                <Flower className="absolute -right-4 -top-4 h-8 w-8 rotate-12 text-sunflower transition-transform duration-500 group-hover:rotate-45" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="font-deva text-lg text-inksoft">
            कोई भी फूल किसी भी रंग में — <span className="italic">custom orders always open.</span>
          </p>
        </Reveal>
      </div>

      {active && <QuickView p={active} onClose={close} />}
    </section>
  );
}
