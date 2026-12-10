/**
 * THE GULDASTA COLLECTION — six blooms, currently in showcase.
 *
 * PRICING: the numbers below are INDICATIVE price points for handmade
 * chenille (pipe-cleaner) flowers in India. The owner adjusts them here and
 * every card, cart and checkout follows. Orders are confirmed on WhatsApp,
 * so nobody is ever charged a wrong number.
 */

export type Category = "bouquets" | "stems" | "desk" | "keychain";

export type Variant = {
  id: string;
  label: string;
  price: number;
  note?: string;
};

export type Product = {
  id: string;
  slug: string;
  no: string;
  name: string;
  hindi: string;
  punjabi: string;
  botanical: string;
  botanicalNote: string;
  tagline: string;
  taglineDeva: string;
  body: string;
  story: string[];
  photo: string;
  alt: string;
  badge: string;
  categories: Category[];
  variants: Variant[];
  facts: string[];
  note?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "surajmukhi",
    slug: "sunflower",
    no: "01",
    name: "Sunflower",
    hindi: "सूरजमुखी",
    punjabi: "ਸੂਰਜਮੁੱਖੀ",
    botanical: "Helianthus",
    botanicalNote: "“the one that follows the sun” — ours stopped following and became it.",
    tagline: "The sun, but make it forever.",
    taglineDeva: "घर की धूप — जो कभी छुपे नहीं।",
    body: "Two dozen rescued-yellow petals, wrapped and shaped one by one until the room warms up. It does not follow the sun anymore — it has become the sun.",
    story: [
      "This is the flower that started the workshop: a sunflower on a study table in a rented room in the hills, still open in February, still yellow in July. Real ones dropped their heads in three days. This one held its chin up through two monsoons and one heartbreak.",
      "Each head is built petal by petal from recycled plastic fibre around a wired centre — the brown spiral is rolled by hand, never moulded. The leaves are cut and creased individually, which is why every sunflower leans a little differently, like a crowd at a wedding.",
    ],
    photo: "/images/sunflower-vase.webp",
    alt: "Sunflowers made of fuzzy recycled fibre standing in a sage-green vase on a wooden table",
    badge: "BESTSELLER",
    categories: ["bouquets", "stems", "keychain"],
    variants: [
      { id: "single", label: "Single stem", price: 299, note: "one head, one long stem, wrapped" },
      { id: "bunch-6", label: "Bunch of 6", price: 999, note: "hand-tied in newsprint + ribbon" },
      { id: "keychain-pair", label: "Keychain pair", price: 499, note: "two mini sunflowers on keyrings" },
      { id: "bunch-12", label: "Bunch of 12", price: 1699, note: "the full-dining-table show" },
    ],
    facts: ["9–11 cm head on the big blooms", "wired stem, holds any pose", "no water, no pollen, no fuss"],
  },
  {
    id: "gulab",
    slug: "gulab-rose",
    no: "02",
    name: "Gulab",
    hindi: "गुलाब",
    punjabi: "ਗੁਲਾਬ",
    botanical: "Rosa",
    botanicalNote: "“gul + ab” — the flower and the water. Ours needs neither.",
    tagline: "A rose a day keeps the grey away.",
    taglineDeva: "गुलाब — और गुलाब जैमुन की कसर छोड़ दो।",
    body: "Crimson layers, each petal folded in a slightly different mood — that is how you know a hand made it. Comes as a single showstopper or a full bush.",
    story: [
      "The gulab is where the wordplay refuses to stop: gul + ab, the flower and the water. We kept the flower and dropped the water. It is a rose that never needs a vase, never drops a petal on the good tablecloth, and never makes you feel guilty for forgetting it existed.",
      "Petals are cut, pressed and rolled by hand into a tight spiral, then opened one fold at a time. No two unfold the same. The stem is wired, so you can pose it — half-open, fully blushing, or dramatically leaning over a book you are pretending to read.",
    ],
    photo: "/images/rose-crimson.webp",
    alt: "A deep crimson rose made of textured recycled fibre with two green leaves",
    badge: "GULDASTA N°02",
    categories: ["bouquets", "stems", "desk"],
    variants: [
      { id: "single", label: "Single stem", price: 249 },
      { id: "bunch-6", label: "Bunch of 6", price: 899 },
      { id: "table-bush", label: "Table bush", price: 1499, note: "a full potted-style bush" },
    ],
    facts: ["folded petal by petal", "wired stem, posable", "the flower that never needs water"],
  },
  {
    id: "tulip",
    slug: "tulip",
    no: "03",
    name: "Tulip",
    hindi: "ट्यूलिप",
    punjabi: "ਟਿਊਲਿਪ",
    botanical: "Tulipa",
    botanicalNote: "“the turban flower” — fat-bellied, quietly gossiping.",
    tagline: "Two lips, one smile.",
    taglineDeva: "बसंत का पहला ख़त।",
    body: "Kashmir grows them in fields; we grow them stem by stem on a table. Blush pink, fat-bellied, always slightly gossiping with each other.",
    story: [
      "Tulips are the show-offs of spring: six petals, one cup, zero subtlety. Ours are cut from blush and cream fibre, rolled into that fat little belly, and set on long wired stems so the bunch can lean into each other the way tulips do when nobody is watching.",
      "They are the safest gift we make — universally understood, impossible to overwater, and they survive being carried in a bus, a bag, and a bad mood. Kashmir grows them in fields; we grow them on a table in the foothills, which is slower but considerably drier.",
    ],
    photo: "/images/tulip-pink.webp",
    alt: "Pink pipe-cleaner tulips with long green leaves against a pale wall",
    badge: "SPRING DROP",
    categories: ["bouquets", "stems"],
    variants: [
      { id: "single", label: "Single stem", price: 279 },
      { id: "bunch-6", label: "Bunch of 6", price: 1099 },
      { id: "bunch-12", label: "Bunch of 12", price: 1899, note: "the spring statement" },
    ],
    facts: ["six-petal cup, hand-rolled", "long wired stem", "no chill needed, unlike the real ones"],
  },
  {
    id: "kumudini",
    slug: "lily-lavender",
    no: "04",
    name: "Lily & Lavender",
    hindi: "कुमुदिनी",
    punjabi: "ਲਿਲੀ",
    botanical: "Lilium",
    botanicalNote: "“kumudini, the moonlight one” — for desks that need a constellation.",
    tagline: "Moonlight that never sets.",
    taglineDeva: "पढ़ाई की मेज़ पर चाँदनी।",
    body: "Cream lilies with violet spikes tied in organdy — the study-table constellation. For people who say “I kill every plant” and mean it.",
    story: [
      "Kumudini is the moonlight flower, the one that opens when the sun gives up. This bunch is cream lilies with lavender spikes, tied in organdy so the whole thing looks like a small night sky somebody put on your desk.",
      "It is the chosen bouquet of the plant-killers among us: no watering schedule, no drainage anxiety, no guilt. Just six cream trumpets, a handful of violet, and a promise that the constellation stays put through exam season and job season alike.",
    ],
    photo: "/images/lily-lavender.webp",
    alt: "A hand holding cream and purple pipe-cleaner lilies tied with lavender sprigs",
    badge: "HAND-TIED",
    categories: ["bouquets", "desk"],
    variants: [
      { id: "desk-mini", label: "Desk mini", price: 599, note: "3 lilies, tight and tidy" },
      { id: "hand-tied", label: "Hand-tied bunch", price: 1299 },
      { id: "organdy", label: "With organdy wrap", price: 1499, note: "gift-ready, ribbon and all" },
    ],
    facts: ["cream + violet, hand-tied", "desk-size or full bunch", "survives the darkest corner"],
  },
  {
    id: "sadabahar",
    slug: "sadabahar",
    no: "05",
    name: "Sadabahar",
    hindi: "सदाबहार",
    punjabi: "ਸਦਾਬਹਾਰ",
    botanical: "Catharanthus",
    botanicalNote: "“sadā + bahār” — always in bloom. The brand flower, obviously.",
    tagline: "The brand flower. Obviously.",
    taglineDeva: "सदा बहार — फूल जो मुरझाएँ नहीं।",
    body: "Sadabahar literally means ever-blooming — the flower that lent our whole idea its name. A jar of these is a promise: the season never ends here.",
    story: [
      "Every brand needs a flower that explains it in one word. Ours is sadabahar — sadā, always; bahār, in bloom. It is the promise baked into the name: the season does not end, the petal does not drop, the jar does not need a saucer.",
      "The jar arrangement is the closest thing we make to a still life: pink heads, green leaves, a glass jar, and no water line to top up. Put it on a windowsill and forget it for a year. It will still be blooming when you remember.",
    ],
    photo: "/images/sadabahar-jar.webp",
    alt: "Pink crochet-style flowers with green leaves arranged in a glass jar",
    badge: "THE BRAND FLOWER",
    categories: ["bouquets", "stems", "desk"],
    variants: [
      { id: "single", label: "Single stem", price: 249 },
      { id: "bouquet", label: "Bouquet", price: 999 },
      { id: "jar", label: "Jar arrangement", price: 1199, note: "glass jar, ready to display" },
    ],
    facts: ["the flower that named the brand", "jar arrangement, no water", "blooms through every season"],
  },
  {
    id: "gerbera",
    slug: "gerbera-daisy",
    no: "06",
    name: "Gerbera",
    hindi: "जर्बेरा",
    punjabi: "ਜਰਬੇਰਾ",
    botanical: "Gerbera",
    botanicalNote: "“the daisy, but dandy” — the extrovert of the collection.",
    tagline: "The grin of the guldasta.",
    taglineDeva: "हर रोज़ की बड़ी सी मुस्कान।",
    body: "Wide-open face, sugar-coral petals, a cream centre that catches every bit of light. The extrovert of the collection — it makes the whole vase laugh.",
    story: [
      "A gerbera is a daisy that went to a party and never came home. Ours has a wide-open coral face, a cream centre, and the general air of somebody laughing at their own joke.",
      "It is the flower we put in the middle when a bunch looks too polite. Two gerberas and a tulip start an argument; three gerberas and a rose start a friendship. It is also the easiest way to make a room look like it has a better sense of humour than it does.",
    ],
    photo: "/images/product-gerbera-ai.webp",
    alt: "Coral pink gerbera daisies with fuzzy fibre petals in kraft paper",
    badge: "NEW",
    categories: ["bouquets", "stems"],
    variants: [
      { id: "single", label: "Single stem", price: 299 },
      { id: "pair", label: "Pair", price: 549, note: "two faces, twice the grin" },
      { id: "mixer", label: "Guldasta mixer", price: 799, note: "three stems for an existing bunch" },
    ],
    facts: ["wide coral face, cream centre", "the extrovert of the vase", "sold as single, pair or mixer"],
    note: "Studio render shown — real-piece photos land with the spring drop.",
  },
];

export const CATEGORIES: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "ALL SIX" },
  { id: "bouquets", label: "BOUQUETS" },
  { id: "stems", label: "SINGLE STEMS" },
  { id: "desk", label: "DESK & JAR" },
  { id: "keychain", label: "KEYCHAIN" },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const minPrice = (p: Product) =>
  p.variants.reduce((m, v) => Math.min(m, v.price), Infinity);

export const related = (p: Product, n = 3) =>
  PRODUCTS.filter((x) => x.id !== p.id && x.categories.some((c) => p.categories.includes(c)))
    .slice(0, n);

export const TICKER_WORDS: { en: string; native: string; script: "deva" | "gur" }[] = [
  { en: "PHOOL", native: "फूल", script: "deva" },
  { en: "PHULL", native: "ਫੁੱਲ", script: "gur" },
  { en: "GULAB", native: "ਗੁਲਾਬ", script: "gur" },
  { en: "SADABAHAR", native: "सदाबहार", script: "deva" },
  { en: "SURAJMUKHI", native: "सूरजमुखी", script: "deva" },
  { en: "KUMUDINI", native: "ਲਿਲੀ", script: "gur" },
  { en: "PHOOLDEI", native: "फूलदेई", script: "deva" },
  { en: "BURANSH", native: "बुरांश", script: "deva" },
  { en: "DEHRI", native: "देहरी", script: "deva" },
  { en: "GULDASTA", native: "गुलदस्ता", script: "deva" },
  { en: "JARBERA", native: "ਜਰਬੇਰਾ", script: "gur" },
  { en: "PHOOL DEI", native: "ਫੂਲਦੇਈ", script: "gur" },
];
