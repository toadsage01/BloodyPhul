import type { Metadata } from "next";
import {
  Shrikhand,
  Modak,
  Newsreader,
  Courier_Prime,
  Noto_Sans_Gurmukhi,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://bloodyphool.example.com"), // TODO owner: set the real domain
  title: "Bloody Phool — फूल जो मुरझाएँ नहीं",
  description:
    "Recycled plastic fibre, bent by hand into flowers that never wilt. Made for the phuls — फूल, not fools. From the Himalayas, with love.",
  openGraph: {
    title: "Bloody Phool — फूल जो मुरझाएँ नहीं",
    description:
      "Handmade flowers from recycled plastic fibre. Sunflower, gulab, tulip, lily, sadabahar, gerbera — the guldasta that never wilts.",
    images: ["/images/poster-phooldei.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${shrikhand.variable} ${modak.variable} ${newsreader.variable} ${courier.variable} ${gurmukhi.variable} ${tiro.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
