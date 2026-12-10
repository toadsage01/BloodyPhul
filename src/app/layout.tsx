import type { Metadata } from "next";
import {
  Shrikhand,
  Modak,
  Newsreader,
  Courier_Prime,
  Noto_Sans_Gurmukhi,
  Tiro_Devanagari_Hindi,
  Fraunces,
} from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/config";
import { CartProvider } from "@/lib/cart-context";
import { VoiceProvider } from "@/components/VoiceProvider";

const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shrikhand",
  display: "swap",
});

const modak = Modak({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-modak",
  display: "swap",
});

const newsreader = Newsreader({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const courier = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
});

const gurmukhi = Noto_Sans_Gurmukhi({
  weight: ["400", "600"],
  subsets: ["gurmukhi", "latin"],
  variable: "--font-gurmukhi",
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "Bloody Phool — फूल जो मुरझाएँ नहीं",
    template: "%s · Bloody Phool",
  },
  description:
    "Handmade flowers of recycled plastic fibre, bent petal by petal in the Himalayan foothills. Sunflower, gulab, tulip, lily, sadabahar, gerbera — the guldasta that never wilts. Made for the phuls.",
  keywords: [
    "chenille flowers",
    "pipe cleaner flowers",
    "handmade bouquet",
    "recycled plastic flowers",
    "never wilt flowers",
    "Uttarakhand craft",
    "Phool Dei",
  ],
  openGraph: {
    title: "Bloody Phool — फूल जो मुरझाएँ नहीं",
    description:
      "The guldasta that never wilts. Six handmade blooms, bent from recycled plastic fibre in the Himalayan foothills.",
    images: [
      { url: "/images/hero-valley.webp", width: 1344, height: 768, alt: "A Himalayan valley in spring" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloody Phool — फूल जो मुरझाएँ नहीं",
    description:
      "Handmade flowers of recycled plastic fibre. Never watered, never wilting, never sorry.",
    images: ["/images/hero-valley.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${shrikhand.variable} ${modak.variable} ${newsreader.variable} ${courier.variable} ${gurmukhi.variable} ${tiro.variable} ${fraunces.variable}`}
    >
      <body className="antialiased">
        <VoiceProvider>
          <CartProvider>{children}</CartProvider>
        </VoiceProvider>
      </body>
    </html>
  );
}
