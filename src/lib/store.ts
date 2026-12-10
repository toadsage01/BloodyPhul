/**
 * SITE DATA — a tiny JSON store the Admin portal writes to and the public
 * site reads from. Single-user, file-backed; perfect for a small shop.
 */
import fs from "node:fs";
import path from "node:path";
import { GARDENS } from "./gardens";

export type Tone = "english" | "hinglish" | "hindi";

export type Wordplay = {
  id: string;
  text: string;
  tone: Tone;
  active: boolean;
};

export type Tagline = {
  id: string;
  gardenId: string | null;
  text: string;
  active: boolean;
};

export type Comment = {
  id: string;
  name: string;
  text: string;
  gardenId: string | null;
  active: boolean;
};

export type ProductRow = {
  id: string;
  price: number;
  active: boolean;
};

export type Settings = {
  announcement: string;
  whatsapp: string;
  instagram: string;
  checkoutNote: string;
  cursorDefault: "sunflower" | "jasmine" | "lily";
};

export type SiteData = {
  wordplays: Wordplay[];
  taglines: Tagline[];
  comments: Comment[];
  products: Record<string, ProductRow>;
  settings: Settings;
};

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "site.json");

const uid = () => Math.random().toString(36).slice(2, 9);

export function defaultData(): SiteData {
  const wordplays: Wordplay[] = [
    { id: uid(), text: "Phool, not fools.", tone: "english", active: true },
    { id: uid(), text: "फूल है, fool नहीं।", tone: "hinglish", active: true },
    { id: uid(), text: "Sadabahar — isko season nahi hota.", tone: "hinglish", active: true },
    { id: uid(), text: "Gulab jaisa — gussa nahi, bas khushboo.", tone: "hinglish", active: true },
    { id: uid(), text: "A rose a day keeps the grey away.", tone: "english", active: true },
    { id: uid(), text: "सूरजमुखी ने सूरज का पीछा छोड़ दिया — अब वही सूरज है।", tone: "hindi", active: true },
    { id: uid(), text: "Two lips, one smile.", tone: "english", active: true },
    { id: uid(), text: "Murjhane ka tension — bye-bye.", tone: "hinglish", active: true },
    { id: uid(), text: "हर मौसम, हर फूल।", tone: "hindi", active: true },
    { id: uid(), text: "Made for the phuls.", tone: "english", active: true },
    { id: uid(), text: "No water, no drama — bas phool.", tone: "hinglish", active: true },
    { id: uid(), text: "Guldasta with a guarantee: kabhi murjhaaye nahi.", tone: "hinglish", active: true },
  ];
  const taglines: Tagline[] = GARDENS.map((g) => ({
    id: uid(),
    gardenId: g.id,
    text: g.wordplay,
    active: true,
  }));
  const comments: Comment[] = [
    { id: uid(), name: "Aisha, Delhi", text: "Bought the sunflower bouquet for my mother. She watered it for a week before she believed it.", gardenId: "sunflower", active: true },
    { id: uid(), name: "Rohan, Dehradun", text: "Mere desk ka constellation. Zero maintenance, full drama.", gardenId: "lily", active: true },
    { id: uid(), name: "Simran, Chandigarh", text: "The newsprint wrap smells like my grandmother's market. That alone is worth it.", gardenId: "rose", active: true },
  ];
  const products: Record<string, ProductRow> = {};
  for (const g of GARDENS) products[g.id] = { id: g.id, price: g.price, active: true };
  return {
    wordplays,
    taglines,
    comments,
    products,
    settings: {
      announcement: "Free delivery over ₹999 · every order confirmed on WhatsApp",
      whatsapp: "910000000000",
      instagram: "bloody.phool",
      checkoutNote: "Dummy sample rates for now — she confirms the real price on WhatsApp before you pay.",
      cursorDefault: "sunflower",
    },
  };
}

export function getSiteData(): SiteData {
  try {
    if (!fs.existsSync(FILE)) {
      const d = defaultData();
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(FILE, JSON.stringify(d, null, 2));
      return d;
    }
    const parsed = JSON.parse(fs.readFileSync(FILE, "utf8")) as SiteData;
    // keep defaults for anything added later
    const base = defaultData();
    return {
      ...base,
      ...parsed,
      products: { ...base.products, ...(parsed.products ?? {}) },
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return defaultData();
  }
}

export function saveSiteData(data: SiteData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, FILE);
}

export const newId = uid;
