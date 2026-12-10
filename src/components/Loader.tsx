"use client";

import { useEffect, useState } from "react";

const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];

/** A fuzzy fibre flower drawing itself — the loading graphic. */
export default function Loader() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"show" | "fade" | "done">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("bp-seen") === "1";
    } catch {
      /* private mode */
    }
    if (seen) {
      setPhase("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1900;
    const t = window.setInterval(() => {
      const p = Math.min(100, Math.round(((performance.now() - start) / dur) * 100));
      setN(p);
      if (p >= 100) {
        window.clearInterval(t);
        setPhase("fade");
        try {
          sessionStorage.setItem("bp-seen", "1");
        } catch {
          /* noop */
        }
        window.setTimeout(() => {
          setPhase("done");
          document.body.style.overflow = "";
        }, 750);
      }
    }, 50);
    return () => {
      window.clearInterval(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`loader ${phase === "fade" ? "loader-fade" : ""}`}
      role="status"
      aria-label="Loading Bloody Phool"
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <svg viewBox="0 0 120 120" width="128" height="128" aria-hidden="true">
          <defs>
            <filter id="loader-fuzz" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
            </filter>
          </defs>
          <g filter="url(#loader-fuzz)">
            {PETALS.map((a, i) => (
              <ellipse
                key={a}
                className="loader-petal"
                cx="60"
                cy="34"
                rx="11"
                ry="23"
                fill="#E8A01D"
                transform={`rotate(${a} 60 60)`}
                style={{ animationDelay: `${0.15 + i * 0.055}s` }}
              />
            ))}
            <circle cx="60" cy="60" r="14" fill="#4A2A12" />
            {[0, 72, 144, 216, 288].map((a) => (
              <circle
                key={a}
                cx="60"
                cy="54"
                r="2"
                fill="#E8A01D"
                transform={`rotate(${a} 60 60)`}
              />
            ))}
            <path
              className="loader-stem"
              d="M 60,74 C 60,88 56,98 58,112"
              stroke="#4C7A4C"
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              className="loader-stem"
              d="M 58,92 C 46,90 40,84 38,76 C 48,78 54,84 58,92 Z"
              fill="#4C7A4C"
              style={{ animationDelay: "0.9s" }}
            />
          </g>
        </svg>

        <div>
          <p
            className="font-display font-extrabold lowercase leading-none tracking-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}
          >
            bl
            <span className="inline-block align-[-2px] mx-0.5">
              <svg viewBox="0 0 100 100" width="0.72em" height="0.72em" aria-hidden="true">
                {PETALS.map((a) => (
                  <ellipse key={a} cx="50" cy="27" rx="12" ry="22" fill="#E8A01D" transform={`rotate(${a} 50 50)`} />
                ))}
                <circle cx="50" cy="50" r="13" fill="#4A2A12" />
              </svg>
            </span>
            dyphul
          </p>
          <p className="mt-2 font-deva text-[15px] text-muted">फूल है, fool नहीं।</p>
        </div>

        <div className="w-56">
          <div className="h-[3px] overflow-hidden rounded-full bg-ink/15">
            <i />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[9px] tracking-[0.22em] text-muted">
            <span>growing your garden</span>
            <span>{n}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
