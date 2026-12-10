"use client";

import { GARDENS } from "@/lib/gardens";

/** Camera-dial navigation: one tick per garden, on the right edge. */
export default function GardenDial({ active }: { active: string }) {
  return (
    <nav className="garden-dial" aria-label="Gardens">
      {GARDENS.map((g) => (
        <button
          key={g.id}
          className={`dial-item relative ${active === g.id ? "is-active" : ""}`}
          style={{ ["--dial-color" as string]: g.colors.accent }}
          onClick={() => document.getElementById(g.id)?.scrollIntoView({ behavior: "smooth" })}
          aria-label={`Garden ${g.no} — ${g.name}`}
          aria-current={active === g.id ? "true" : undefined}
        >
          <span className="dial-name">{g.name}</span>
          <span className="dial-no">{g.no}</span>
          <span className="dial-line" aria-hidden="true" />
        </button>
      ))}
    </nav>
  );
}
