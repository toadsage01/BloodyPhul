/**
 * BRAND + SHOP CONFIG — the one file the owner edits.
 *
 * PLACEHOLDERS to fill before launch:
 *  - `whatsapp`: real WhatsApp number (country code + number, digits only)
 *  - `instagram`: real Instagram handle
 *  - `email`: real inbox
 * Prices live in `products.ts` and are INDICATIVE until confirmed with the artist.
 * No online payment is taken: every order is confirmed on WhatsApp before you pay.
 */

export const BRAND = {
  name: "Bloody Phool",
  domain: "https://bloodyphul.com",
  whatsapp: "910000000000", // TODO owner — digits only, with country code
  instagram: "bloody.phool", // TODO owner
  email: "namaste@bloodyphul.com", // TODO owner
  madeIn: "Uttarakhand, India",
  coordinates: { lat: "30°43′N", lon: "79°36′E", elevation: "3,600 M" },
};

export const SHIPPING = {
  freeOver: 999,
  flat: 99,
  note: "Free delivery over ₹999. Every order is confirmed on WhatsApp before you pay — no surprise buttons, no fake carts.",
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export const waLink = (text: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

export const igLink = () => `https://instagram.com/${BRAND.instagram.replace("@", "")}`;
