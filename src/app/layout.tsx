import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Baloo_2 } from "next/font/google";
import "./globals.css";
import { getSiteData } from "@/lib/store";
import { GARDENS } from "@/lib/gardens";
import { CartProvider } from "@/lib/cart-context";
import { UiProvider } from "@/components/UiProvider";
import { BRAND } from "@/lib/config";

export const dynamic = "force-dynamic";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const baloo = Baloo_2({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari", "latin"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "Bloody Phool — chenille bouquets that never wilt",
    template: "%s · Bloody Phool",
  },
  description:
    "Ten chenille flower gardens, ten bouquets, bent by hand from recycled plastic fibre. Scroll the garden, pick a bouquet, order on WhatsApp. Phool, not fools.",
  keywords: [
    "chenille flowers",
    "pipe cleaner bouquet",
    "handmade flowers",
    "never wilt bouquet",
    "recycled plastic flowers",
    "Uttarakhand craft",
  ],
  openGraph: {
    title: "Bloody Phool — chenille bouquets that never wilt",
    description:
      "Ten gardens of handmade chenille flowers. Scroll, pick a bouquet, order on WhatsApp.",
    images: [{ url: "/images/products/sunflower.webp", width: 1024, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloody Phool — phool, not fools",
    description: "Handmade chenille bouquets that never wilt.",
    images: ["/images/products/sunflower.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = getSiteData();
  const prices = Object.fromEntries(
    GARDENS.map((g) => [g.id, data.products[g.id]?.price ?? g.price]),
  );
  const activeMap = Object.fromEntries(
    GARDENS.map((g) => [g.id, data.products[g.id]?.active !== false]),
  );

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${baloo.variable}`}
    >
      <body className="antialiased">
        <UiProvider defaultCursor={data.settings.cursorDefault}>
          <CartProvider prices={prices} activeMap={activeMap}>
            {children}
          </CartProvider>
        </UiProvider>
      </body>
    </html>
  );
}
