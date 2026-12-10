import { BRAND } from "@/lib/config";
import FlowerGlyph from "./FlowerGlyph";

type SettingsProp = { whatsapp: string; instagram: string; announcement: string };

export default function SiteFooter({ settings }: { settings: SettingsProp }) {
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    "Namaste Bloody Phool! I want a bouquet.",
  )}`;
  const ig = `https://instagram.com/${settings.instagram.replace("@", "")}`;

  return (
    <footer className="relative z-10 border-t border-line bg-paper/85 px-[clamp(18px,4vw,56px)] pb-10 pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="flex items-center gap-1 font-display text-[34px] font-extrabold lowercase leading-none tracking-tight text-ink">
              bl
              <FlowerGlyph type="sunflower" size={24} className="mx-1 inline-block" />
              dyphul
            </p>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
              Hand-bent chenille flowers made from recycled plastic fibre. No
              water, no wilting, no goodbye — a bouquet with a lifetime warranty
              against murjhapan.
            </p>
            <p className="mt-3 font-deva text-[15px] text-ink">
              दिल से बना · made in Uttarakhand
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-[11px] tracking-[0.08em]">
            <div className="flex flex-col gap-2">
              <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
                Shop
              </p>
              <a href="/shop" className="hover:text-crimson">
                All ten bouquets
              </a>
              <a href="/#sunflower" className="hover:text-crimson">
                The sunflower garden
              </a>
              <a href="/#orchid" className="hover:text-crimson">
                The orchid garden
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
                Talk
              </p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-crimson">
                WhatsApp
              </a>
              <a href={ig} target="_blank" rel="noopener noreferrer" className="hover:text-crimson">
                Instagram
              </a>
              <a href="/admin" className="hover:text-crimson">
                Admin
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-5 text-[9px] tracking-[0.16em] text-muted uppercase sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Bloody Phool · phool, not fools</p>
          <p>30°43′N · 79°36′E · {BRAND.domain.replace("https://", "")}</p>
        </div>
      </div>
    </footer>
  );
}
