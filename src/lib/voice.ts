/**
 * THE VOICE — the site's label layer in three scripts.
 *
 * Editorial copy stays in English (it is a newspaper, after all); the buttons,
 * basket and checkout labels switch between English, Hindi and Punjabi so the
 * shop speaks your language. Garhwali lives in the Word Garden, the folk song
 * and the ticker — that is the fourth voice, reserved for poetry.
 */

export type Locale = "en" | "hi" | "pa";

export const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "hi", label: "हिं", name: "हिन्दी" },
  { code: "pa", label: "ਪੰ", name: "ਪੰਜਾਬੀ" },
];

type Dict = Record<string, string>;

const EN: Dict = {
  "nav.shop": "SHOP",
  "nav.phooldei": "PHOOL DEI",
  "nav.craft": "CRAFT",
  "nav.basket": "BASKET",
  "nav.voice": "VOICE",
  "cart.empty": "Your basket is empty — fix that.",
  "cart.subtotal": "Subtotal",
  "cart.shipping": "Delivery",
  "cart.free": "FREE",
  "cart.total": "Total",
  "cart.checkout": "SEND ORDER — WHATSAPP",
  "cart.remove": "Remove",
  "cart.qty": "Qty",
  "cart.added": "Added to the basket",
  "cart.add": "ADD TO BASKET",
  "cart.close": "Close",
  "cart.continue": "KEEP BROWSING",
  "checkout.name": "Name",
  "checkout.phone": "Phone (WhatsApp)",
  "checkout.address": "Address",
  "checkout.pincode": "Pincode",
  "checkout.note": "Note (optional)",
  "checkout.submit": "PLACE THE ORDER",
  "checkout.summary": "Order summary",
  "checkout.back": "BACK TO THE SHOP",
  "checkout.whatsapp": "OPEN WHATSAPP",
  "checkout.copy": "COPY THE ORDER",
  "checkout.required": "Name, phone and address are needed — she has to know where to send the phool.",
  "hero.browse": "BROWSE THE GULDASTA",
  "hero.edit": "THE PHOOLDEI EDIT",
};

const HI: Dict = {
  "nav.shop": "दुकान",
  "nav.phooldei": "फूलदेई",
  "nav.craft": "कारीगरी",
  "nav.basket": "टोकरी",
  "nav.voice": "आवाज़",
  "cart.empty": "टोकरी खाली है — इसे भर दो।",
  "cart.subtotal": "कुल",
  "cart.shipping": "डिलीवरी",
  "cart.free": "मुफ़्त",
  "cart.total": "कुल",
  "cart.checkout": "ऑर्डर भेजें — व्हाट्सऐप",
  "cart.remove": "हटाएँ",
  "cart.qty": "मात्रा",
  "cart.added": "टोकरी में जोड़ दिया",
  "cart.add": "टोकरी में डालें",
  "cart.close": "बंद करें",
  "cart.continue": "और देखें",
  "checkout.name": "नाम",
  "checkout.phone": "फ़ोन (व्हाट्सऐप)",
  "checkout.address": "पता",
  "checkout.pincode": "पिनकोड",
  "checkout.note": "संदेश (वैकल्पिक)",
  "checkout.submit": "ऑर्डर भेजें",
  "checkout.summary": "ऑर्डर की जानकारी",
  "checkout.back": "दुकान पर लौटें",
  "checkout.whatsapp": "व्हाट्सऐप खोलें",
  "checkout.copy": "ऑर्डर कॉपी करें",
  "checkout.required": "नाम, फ़ोन और पता ज़रूरी है — फूल कहाँ भेजना है, उसे तो पता चले।",
  "hero.browse": "गुलदस्ता देखें",
  "hero.edit": "फूलदेई एडिट",
};

const PA: Dict = {
  "nav.shop": "ਦੁਕਾਨ",
  "nav.phooldei": "ਫੂਲਦੇਈ",
  "nav.craft": "ਕਾਰੀਗਰੀ",
  "nav.basket": "ਟੋਕਰੀ",
  "nav.voice": "ਆਵਾਜ਼",
  "cart.empty": "ਟੋਕਰੀ ਖਾਲੀ ਹੈ — ਇਸ ਨੂੰ ਭਰ ਦਿਓ।",
  "cart.subtotal": "ਕੁੱਲ",
  "cart.shipping": "ਡਿਲੀਵਰੀ",
  "cart.free": "ਮੁਫ਼ਤ",
  "cart.total": "ਕੁੱਲ",
  "cart.checkout": "ਆਰਡਰ ਭੇਜੋ — ਵਟਸਐਪ",
  "cart.remove": "ਹਟਾਓ",
  "cart.qty": "ਮਾਤਰਾ",
  "cart.added": "ਟੋਕਰੀ ਵਿੱਚ ਪਾ ਦਿੱਤਾ",
  "cart.add": "ਟੋਕਰੀ ਵਿੱਚ ਪਾਓ",
  "cart.close": "ਬੰਦ ਕਰੋ",
  "cart.continue": "ਹੋਰ ਦੇਖੋ",
  "checkout.name": "ਨਾਮ",
  "checkout.phone": "ਫ਼ੋਨ (ਵਟਸਐਪ)",
  "checkout.address": "ਪਤਾ",
  "checkout.pincode": "ਪਿੰਨ ਕੋਡ",
  "checkout.note": "ਸੁਨੇਹਾ (ਦੀ ਲੋੜ ਨਹੀਂ)",
  "checkout.submit": "ਆਰਡਰ ਭੇਜੋ",
  "checkout.summary": "ਆਰਡਰ ਦੀ ਜਾਣਕਾਰੀ",
  "checkout.back": "ਦੁਕਾਨ ਤੇ ਵਾਪਸ",
  "checkout.whatsapp": "ਵਟਸਐਪ ਖੋਲ੍ਹੋ",
  "checkout.copy": "ਆਰਡਰ ਕਾਪੀ ਕਰੋ",
  "checkout.required": "ਨਾਮ, ਫ਼ੋਨ ਅਤੇ ਪਤਾ ਲੋੜੀਂਦੇ ਹਨ — ਫੁੱਲ ਕਿੱਥੇ ਭੇਜਣੇ ਹਨ, ਉਸ ਨੂੰ ਪਤਾ ਲੱਗੇ।",
  "hero.browse": "ਗੁਲਦਸਤਾ ਵੇਖੋ",
  "hero.edit": "ਫੂਲਦੇਈ ਐਡੀਟ",
};

const DICTS: Record<Locale, Dict> = { en: EN, hi: HI, pa: PA };

export const t = (locale: Locale, key: string): string =>
  DICTS[locale]?.[key] ?? EN[key] ?? key;

export const isGurmukhi = (locale: Locale) => locale === "pa";
