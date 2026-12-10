# Bloody Phool — v3 · The Garden Shop

**Scroll through ten 3D chenille flower gardens. Click a bouquet to add it. Send the order on WhatsApp.**

A consumer-first rebuild of bloodyphul — clean, bold, playful — built around ten
popular flowers and their colours. This branch (`v3-gardens`) replaces the
v0.2 editorial folio (preserved on `main`) with a mesmerising shopping
experience.

## The experience

1. **Loading bloom** — a fuzzy fibre flower draws itself in (soft-textured, not
   paper-cut) with a growing-garden progress bar. Shows once per session.
2. **Ten gardens in 3D** (`Garden3D.tsx`, react-three-fiber) — scrolling walks
   the camera down a path through ten garden stations, one per flower:
   sunflower, rose, tulip, lily, gerbera, daisy, jasmine, lavender, peony,
   orchid. Each garden tints the page background, dial and accents with the
   flower's colour world. Flowers are instanced meshes with a velvet-sheen
   material + noise bump to fake the chenille fuzz.
3. **The bouquet** — every garden holds a floating bouquet of its own flower,
   wrapped in that flower's paper with its own ribbon. Click it (or the ADD
   button) → it lands in the basket.
4. **Camera dial** — scroll lines on the right edge, one per garden; the active
   line grows and shows the flower's name.
5. **The basket ribbon** — a floating pill on the right edge (between middle
   and bottom) with the running total, styled with a ribbon edge. Opens a
   drawer with quantities, totals and a WhatsApp order.
6. **Flower cursor** — the cursor is a flower: sunflower, jasmine or lily,
   picked in the hamburger menu, remembered per visitor.
7. **Wordplay, in EN / Hindi / Hinglish** — rolls in the top ticker and under
   every garden name, all editable from the admin portal.

## The admin portal (`/admin`)

A single-file JSON store (`data/site.json`, created on first run) + `GET/POST
/api/cms`. The owner can, without touching code:

- **Wordplay** — add, edit, pause ("Live/Paused" = used in the site), delete;
  tag each line english / hinglish / hindi.
- **Tag lines** — one per garden or site-wide; pause/resume.
- **Comments** — the "phool talk" band on the home page.
- **Bouquets** — price per bouquet (dummy rates today) + pause a flower from
  sale everywhere.
- **Settings** — announcement, WhatsApp number, Instagram handle, checkout
  note, default cursor flower.

Changes show on the site on reload (both home and shop read the store
server-side).

## Commerce model

- Prices are **dummy sample rates** (₹999–₹2,099) — set the real ones in
  Admin → Bouquets.
- No online payment: the checkout composes a WhatsApp order message
  (name/phone/address/pincode/note + lines + totals). She confirms, then you
  pay. WhatsApp number is a placeholder until set in Admin → Settings.

## Product photos

`public/images/products/*.webp` — a mix of web-sourced chenille/pipe-cleaner
craft photos and AI studio renders (marked in git history). **Replace them
with real photos of the actual pieces before launch** — same filenames, no
code changes needed.

## Stack

- Next.js 16 (App Router) + Tailwind CSS 4
- react-three-fiber + three for the gardens (instanced fields, scroll-driven
  camera rig)
- Fonts: Bricolage Grotesque (display) · Instrument Sans (body) · Baloo 2
  (Devanagari wordplay)
- File-backed CMS at `data/site.json` via `/api/cms`

## Run

```bash
bun install
bun run build && bun run start   # production — recommended; the preview serves this
bun run dev                      # dev server (HMR websocket may be blocked by sandbox gateways)
```

## Placeholders the owner must fill

| What | Where |
|---|---|
| WhatsApp number | Admin → Settings (or `data/site.json`) |
| Instagram handle | Admin → Settings |
| Real product photos | `public/images/products/*.webp` |
| Real prices | Admin → Bouquets |

---

Phool, not fools. · 30°43′N · 79°36′E
