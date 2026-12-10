"use client";

import { useEffect, useRef } from "react";
import { useUi } from "./UiProvider";
import FlowerGlyph from "./FlowerGlyph";

/** A flower instead of a cursor — sunflower, jasmine or lily, picked in the menu. */
export default function Cursor() {
  const { cursor } = useUi();
  const el = useRef<HTMLDivElement>(null);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, s: 1, ts: 1 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");
    const st = state.current;
    st.x = st.tx = window.innerWidth / 2;
    st.y = st.ty = window.innerHeight / 2;

    const onMove = (e: PointerEvent) => {
      st.tx = e.clientX;
      st.ty = e.clientY;
      const t = e.target as Element | null;
      st.ts = t && t.closest("a,button,[data-cursor]") ? 1.55 : 1;
    };
    const onLeave = () => {
      if (el.current) el.current.style.opacity = "0";
    };
    const onEnter = () => {
      if (el.current) el.current.style.opacity = "1";
    };

    let raf = 0;
    const tick = () => {
      st.x += (st.tx - st.x) * 0.22;
      st.y += (st.ty - st.y) * 0.22;
      st.s += (st.ts - st.s) * 0.18;
      if (el.current) {
        el.current.style.transform = `translate3d(${st.x}px, ${st.y}px, 0) scale(${st.s}) rotate(${st.s > 1.2 ? 12 : 0}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div ref={el} className="cursor-flower" aria-hidden="true">
      <FlowerGlyph type={cursor} size={38} />
    </div>
  );
}
