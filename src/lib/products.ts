export type Product = {
  id: string;
  no: string;
  name: string;
  hindi: string;
  punjabi: string;
  botanical: string;
  tagline: string;
  taglineDeva: string;
  body: string;
  variants: string[];
  photo: string;
  alt: string;
  badge: string;
  note?: string;
};

/**
 * PLACEHOLDER ALERT
 * - `price` intentionally omitted: pricing is being finalised with the artist.
 *   Every card shows "rate puchho — enquire" instead of a fake number.
 * - contact handles (WhatsApp number, Instagram) are placeholders in SiteFooter/Enquire.
 * - product-gerbera-ai.webp is an AI studio render, NOT a photo of a real piece.
 */
export const PRODUCTS: Product[] = [
  {
    id: "surajmukhi",
    no: "1",
    name: "Sunflower",
    hindi: "सूरजमुखी",
    punjabi: "ਸੂਰਜਮੁੱਖੀ",
    botanical: "Helianthus — “the one that follows the sun”",
    tagline: "The sun, but make it forever.",
    taglineDeva: "घर की धूप — jo kabhi chhup na jaye.",
    body: "Two dozen rescued-yellow petals, wrapped and shaped one by one until the room warms up. It does not follow the sun anymore — it has become the sun.",
    variants: ["bouquet", "single stem", "keychain"],
    photo: "/images/sunflower-vase.webp",
    alt: "Orange pipe-cleaner sunflowers in a green vase on a wooden table",
    badge: "BESTSELLER",
  },
  {
    id: "gulab",
    no: "2",
    name: "Gulab",
    hindi: "गुलाब",
    punjabi: "ਗੁਲਾਬ",
    botanical: "Rosa — “gul + ab, the flower and water”",
    tagline: "A rose a day keeps the grey away.",
    taglineDeva: "गुलाब, जैमुन की कसर छोड़ दो।",
    body: "Crimson layers, each petal folded in a slightly different mood — that is how you know a hand made it. Comes as a single showstopper or a full bush.",
    variants: ["single stem", "bouquet", "table bush"],
    photo: "/images/rose-crimson.webp",
    alt: "Deep crimson pipe-cleaner rose with green leaves",
    badge: "GULDASTA n°2",
  },
  {
    id: "tulip",
    no: "3",
    name: "Tulip",
    hindi: "ट्यूलिप",
    punjabi: "ਟਿਊਲਿਪ",
    botanical: "Tulipa — “the turban flower”",
    tagline: "Two lips, one smile.",
    taglineDeva: "बसंत का पहला ख़त।",
    body: "Kashmir grows them in fields; we grow them stem by stem on a table. Blush pink, fat-bellied, always slightly gossiping with each other.",
    variants: ["bunch of 6", "bunch of 12", "single stem"],
    photo: "/images/tulip-pink.webp",
    alt: "Pink pipe-cleaner tulips with long green leaves",
    badge: "SPRING DROP",
  },
  {
    id: "kumudini",
    no: "4",
    name: "Lily & Lavender",
    hindi: "कुमुदिनी",
    punjabi: "ਲਿਲੀ",
    botanical: "Lilium — “kumudini, the moonlight one”",
    tagline: "Moonlight that never sets.",
    taglineDeva: "पढ़ाई की मेज़ पर चाँदनी।",
    body: "Cream lilies with violet spikes tied in organdy — the study-table constellation. For people who say “I kill every plant” and mean it.",
    variants: ["hand-tied bunch", "desk mini", "with organdy wrap"],
    photo: "/images/lily-lavender.webp",
    alt: "Hand holding a bouquet of purple and cream pipe-cleaner lilies with lavender",
    badge: "HAND-TIED",
  },
  {
    id: "sadabahar",
    no: "5",
    name: "Sadabahar",
    hindi: "सदाबहार",
    punjabi: "ਸਦਾਬਹਾਰ",
    botanical: "Catharanthus — “sadā + bahār: always in bloom”",
    tagline: "The brand flower. Obviously.",
    taglineDeva: "सदा बहार — forever in bloom.",
    body: "Sadabahar literally means ever-blooming — the flower that lent our whole idea its name. A jar of these is a promise: the season never ends here.",
    variants: ["jar arrangement", "bouquet", "single stem"],
    photo: "/images/sadabahar-jar.webp",
    alt: "Pink crochet roses in a glass jar with green crochet leaves",
    badge: "THE BRAND FLOWER",
  },
  {
    id: "gerbera",
    no: "6",
    name: "Gerbera",
    hindi: "जर्बेरा",
    punjabi: "ਜਰਬੇਰਾ",
    botanical: "Gerbera — “the daisy, but dandy”",
    tagline: "The grin of the guldasta.",
    taglineDeva: "हर रोज़ की बड़ी सी मुस्कान।",
    body: "Wide-open face, sugar-coral petals, a cream centre that catches every bit of light. The extrovert of the collection — it makes the whole vase laugh.",
    variants: ["pair", "single stem", "mixer in guldasta"],
    photo: "/images/product-gerbera-ai.webp",
    alt: "Coral pink gerbera daisies made of fuzzy fibre in kraft paper",
    badge: "NEW",
    note: "Studio render shown — real-piece photos coming with the spring drop.",
  },
];

export const TICKER_WORDS: { en: string; native: string }[] = [
  { en: "SURAJMUKHI", native: "सूरजमुखी" },
  { en: "GULAB", native: "ਗੁਲਾਬ" },
  { en: "KUMUDINI", native: "कुमुदिनी" },
  { en: "SADABAHAR", native: "सदाबहार" },
  { en: "GULDASTA", native: "गुलदस्ता" },
  { en: "PHOOLDEI", native: "फूलदेई" },
  { en: "TULIP", native: "ਟਿਊਲਿਪ" },
  { en: "PHUL", native: "ਫੁੱਲ" },
  { en: "JARBERA", native: "जर्बेरा" },
  { en: "PHOOL", native: "फूल" },
];
