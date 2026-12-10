"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { FlowerType } from "./FlowerGlyph";

type UiValue = {
  cursor: FlowerType;
  setCursor: (c: FlowerType) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
};

const UiContext = createContext<UiValue | null>(null);
const KEY = "bloodyphul.cursor";

export function UiProvider({
  children,
  defaultCursor = "sunflower",
}: {
  children: ReactNode;
  defaultCursor?: FlowerType;
}) {
  const [cursor, setCursorState] = useState<FlowerType>(defaultCursor);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as FlowerType | null;
    if (saved === "sunflower" || saved === "jasmine" || saved === "lily") {
      setCursorState(saved);
    }
  }, []);

  const setCursor = useCallback((c: FlowerType) => {
    setCursorState(c);
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <UiContext.Provider value={{ cursor, setCursor, menuOpen, setMenuOpen }}>
      {children}
    </UiContext.Provider>
  );
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi must be used inside <UiProvider>");
  return ctx;
}
