"use client";

import { useEffect, useState } from "react";
import { GARDENS, type Garden } from "@/lib/gardens";
import GardenCanvas from "./Garden3D";
import GardenSection from "./GardenSection";
import GardenDial from "./GardenDial";
import CartFloater from "./CartFloater";
import TopBar from "./TopBar";
import Loader from "./Loader";
import Cursor from "./Cursor";
import QuickView from "./QuickView";
import CommentsBand from "./CommentsBand";
import SiteFooter from "./SiteFooter";

type PublicComment = { name: string; text: string; gardenId: string | null };
type SettingsProp = { whatsapp: string; instagram: string; announcement: string };

export default function GardenExperience({
  wordplays,
  taglines,
  prices,
  activeMap,
  comments,
  settings,
}: {
  wordplays: string[];
  taglines: Record<string, string>;
  prices: Record<string, number>;
  activeMap: Record<string, boolean>;
  comments: PublicComment[];
  settings: SettingsProp;
}) {
  const [active, setActive] = useState("sunflower");
  const [photo, setPhoto] = useState<Garden | null>(null);
  const garden = GARDENS.find((g) => g.id === active) ?? GARDENS[0];

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const idx = Math.min(
          GARDENS.length - 1,
          Math.max(0, Math.round(window.scrollY / (window.innerHeight || 1))),
        );
        setActive(GARDENS[idx]?.id ?? "sunflower");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="garden-shell"
      style={{
        ["--garden-bg" as string]: garden.colors.bg,
        ["--garden-bg2" as string]: garden.colors.bg2,
      }}
    >
      <GardenCanvas />

      {GARDENS.map((g, i) => (
        <GardenSection
          key={g.id}
          g={g}
          index={i}
          isActive={active === g.id}
          tagline={taglines[g.id] ?? g.wordplay}
          price={prices[g.id] ?? g.price}
          active={activeMap[g.id] !== false}
          onPhoto={() => setPhoto(g)}
          showHint={i === 0}
          announcement={i === 0 ? settings.announcement : undefined}
        />
      ))}

      <CommentsBand comments={comments} />
      <SiteFooter settings={settings} />

      <GardenDial active={active} />
      <CartFloater />
      <TopBar wordplays={wordplays} />
      {photo && <QuickView g={photo} onClose={() => setPhoto(null)} />}
      <Cursor />
      <Loader />
    </div>
  );
}
