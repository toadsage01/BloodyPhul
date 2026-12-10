# Bloody Phool — फूल जो मुरझाएँ नहीं

The official showcase site for **Bloody Phool (Bl✿✿dy! फूल)** — handmade flowers
made from recycled plastic fibre, bent petal by petal in Uttarakhand.
*Made for the phuls. Phool, not fools.*

## The concept — "The Daily Phool"

The site is a vintage newspaper that never wilts. It fuses three things from
the brand's own world:

1. **The newspaper wrap** — every bouquet ships wrapped in newspaper-print
   paper with a red ribbon, so the site itself reads like a paper: masthead,
   dateline (`अंक №01 · CHAITRA SANKRANTI SPECIAL`), a four-language ticker,
   and classified ads that sell.
2. **The field-notes editorial** (the Phooldei poster she loved) — coordinates,
   weather, elevation chips frame the hero; Phool Dei is folded in as the
   brand's origin myth: *Bloody Phool is Phool Dei that lasts all 12 months.*
3. **The groovy guldasta posters** — Shrikhand (Latin) + Modak (Devanagari)
   recreate the fat vintage lettering with flowers replacing the "o"s.

Wordplay runs across **English · हिन्दी · ਪੰਜਾਬੀ · गढ़वली** (Phool Dei folk
song, phulkari spirit, gulab-jamun jokes, murjhapan warranty).

## Stack

- Next.js 16 (App Router, static prerender) + Tailwind CSS 4
- Fonts self-hosted via `next/font`: Shrikhand, Modak, Newsreader,
  Courier Prime, Noto Sans Gurmukhi, Tiro Devanagari Hindi
- No database — the catalogue lives in `src/lib/products.ts`

## Run

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # static production build
```

## Placeholders the owner must fill

| Where | What | File |
|---|---|---|
| WhatsApp number `910000000000` | real number | `src/components/Catalogue.tsx`, `src/components/SiteFooter.tsx` |
| Instagram handle `bloody.phool` | real handle | same files |
| `metadataBase` domain | real URL | `src/app/layout.tsx` |
| Prices | deliberately omitted — "RATE PUCHHO" enquire buttons until pricing is finalised | `src/lib/products.ts` |
| Gerbera photo | currently an AI studio render (`product-gerbera-ai.webp`) — replace with a real photo | `public/images/` |

## Product catalogue (current 6)

n°1 Surajmukhi / Sunflower · n°2 Gulab / Rose · n°3 Tulip ·
n°4 Kumudini / Lily & Lavender · n°5 Sadabahar (the brand flower) ·
n°6 Gerbera — each with variants (bouquet, stem, keychain…).

## Concept visuals

`docs/concepts/` — early art-direction studies: seed-packet poster, Phooldei
capsule poster, newspaper-wrap packaging.

---

दिल से बना · ਦਿਲ ਨਾਲ ਬਣੀ · made in Uttarakhand
