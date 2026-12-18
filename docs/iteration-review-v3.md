# Bloody Phool — v3 "The Garden Shop" iteration review

**Purpose of this document:** a handoff for independent inspection (Claude) covering
what this iteration actually built, an honest self-review with the defects found and
fixed, a realisation of the remaining complexity (tiered), the division of work into
modules with their contracts, and a time-boxed plan to finish in limited time.

- Repo: `toadsage01/BloodyPhul` (private)
- Branch: `v3-gardens` (base: `main` = v0.2 "Phool Folio")
- Stack: Next.js 16 (App Router) + React 19 + Tailwind v4 + three 0.187 + @react-three/fiber 9, bun
- Verified against: **production build** (`bun run build` + `next start -p 3001`), headless Chromium
  QA shots at 1440×900 and 390×844, plus DOM/scroll/WebGL probes.

---

## 1. What exists and works (verified this pass)

| Requirement (from the brief) | Status | Evidence |
| --- | --- | --- |
| Scroll 3D garden corridor, one garden per viewport | **Works** | 10 stations at z = −30·i; camera glides with scroll; QA shots of gardens 1/3/5/8/9 |
| Each garden shows its chenille flower field | **Works** | Instanced petals/centers/stems per garden, garden-specific palette |
| Each garden also shows its finished bouquet, matching wrap | **Works** | Bouquet = 5 heads + wrap cone + ribbon torus + tails + soft shadow |
| Click bouquet → add to cart | **Works** | `Garden3D.Bouquet onClick → cart.add(g.id)`; floater appears; drawer totals correct (₹1,299 + 2×₹1,499 = ₹4,297) |
| Ribbon floater, lower-right edge, price visible | **Works** | `CartFloater` — only when count > 0; shows total + count badge |
| Camera-dial scroll lines, one per garden, right edge | **Works** | `GardenDial` — 10 ticks, active accent colour, smooth-scrolls to garden |
| Flower cursor (sunflower/jasmine/lily) picked in hamburger menu | **Works** | `Cursor` + `MenuOverlay` picker; fine-pointer only; grows over links |
| Loading animation inspired by gardenletters, but fibre not paper | **Works** | `Loader` — SVG flower with `feTurbulence` displacement fuzz, draw-in petals, % counter, once per session |
| 10 popular flowers/colours, site palette follows | **Works** | `gardens.ts` — sunflower, rose, tulip, lily, gerbera, daisy, jasmine, lavender, peony, orchid; shell bg cross-fades per garden |
| Admin portal: word plays, tag lines, comments, prices, settings — CRUD + apply to site | **Works** | `/admin` (5 tabs) + `/api/cms` (typed actions, file-backed `data/site.json`, atomic write) |
| Dummy rates until real pricing | **Works** | Prices come from `data/site.json` (`products[g.id].price`); admin "Bouquets" tab edits them |
| Word plays limited to English / Hinglish / Hindi | **Works** | `Tone` enum on every wordplay; ticker renders active ones |

Also passing: all routes 200 (`/`, `/shop`, `/admin`, `/checkout`, 404), no horizontal
overflow on any route (scrollWidth == innerWidth at both viewports), zero broken images,
production build compiles clean.

## 2. Self-review — defects found and fixed in this pass

1. **Scroll→garden mapping assumed each section is exactly one viewport tall.**
   `scrollY / innerHeight` drifts the moment a section overflows (mobile). Fixed with
   `src/lib/scroll.ts` (`gardenScrollState`): reads real `offsetTop`s, returns
   `{ index, progress }`; `CameraRig` and `GardenExperience` share it, so the camera
   glide and the active-copy highlight can never disagree.
2. **Mobile occlusion:** foreground heads covered the copy/CTA at 390px. CameraRig now
   pulls back (+3.6 z), lifts (+0.7 y) and shifts `lookAt.x` 0.75 → 0.1 on narrow
   aspect (<0.8), pushing the field right of the text column.
3. **Admin API was fully open** — anyone could POST `/api/cms`. Added `x-admin-key`
   gate (`BP_ADMIN_KEY`, default `phool-admin` until hosting is chosen) + key screen on
   `/admin` (stored in localStorage, 401 clears it). Verified: 401 without key, 200 with.
4. **No pointer affordance on the bouquet** — `document.body.style.cursor` toggled on
   hover now.
5. **Dead dependency**: `@react-three/drei` was installed but never imported — removed.
6. **QA harness bug (not a site bug, but it cost hours):** `scripts/shoot3.py` QA against
   the dev server froze on the loader — Turbopack dev + HMR websocket
   (`ERR_INVALID_HTTP_RESPONSE`) never hydrates in this sandbox's headless Chromium.
   **Production hydrates instantly.** All QA must run against `next start`, not `next dev`.
   (`BP_BASE` env added to the script.)

## 3. Complexity realisation (honest tiering)

**Tier A — solved, in the repo.** Instanced geometry (~2–3k instances across 10 gardens,
one draw call per mesh), scroll corridor, cart/CMS/WhatsApp flow, admin, loader, cursor.
The 3D here is deliberately *primitive-based* (spheres, cylinders, torus) with
`meshPhysicalMaterial` sheen — no external models, no textures to host, no loaders. That
is *why* it is finished: the complexity was budgeted into composition, not assets.

**Tier B — visible gaps, medium effort, highest visual ROI:**
- **B1. Shape-aware flowers.** `Garden.shape` (`sun | rose | cup | star | spike | ruffle`)
  exists in the data but the renderer ignores it — every garden is the same petal-ring
  prototype scaled differently. A rose should read as folded concentric rings, a tulip as
  a closed cup, lavender as a stacked spike. This is the single biggest realism win and
  touches only `Garden3D.tsx` (petal placement per shape, ~120 lines + per-shape params
  in `gardens.ts`).
- **B2. Mobile occlusion polish.** The framing fix works; next step is moving the
  bouquet's x on narrow screens (`position={[1.25,0,0]}` → ~2.2) and capping camera pull
  so the bouquet never crosses the CTA zone.
- **B3. Admin photo uploads.** `QuickView` shows `g.photo`; admin can't change it yet.
  Needs a small upload route (base64 → `public/images/products/`) + a URL field.
- **B4. Fallback when WebGL is unavailable.** Today the canvas is blank and copy still
  shows (graceful), but there is no detection: add a `getContext` probe and mount a static
  photo hero instead.

**Tier C — genuinely hard; schedule deliberately or defer:**
- **C1. Fibre-accurate chenille look.** Real pipe-cleaner fuzz = alpha-card sprites or
  displacement, ideally texture-baked. Risky (perf, uncanny valley). Cheaper first step:
  two-ring petals + noise bump already present; evaluate after B1.
- **C2. Bouquet builder** (pick flowers, wrap, ribbon → price). New state model + cart
  line type; do only after B1 makes the flowers believable.
- **C3. Low-end Android perf.** Software-GL QA showed the lerp lagging (frame pacing),
  not the maths. `performance={{min:0.5}}` and dpr cap 1.75 are in; if needed, add
  frameloop throttling when `index`/`progress` settle (demand mode + invalidate).
- **C4. Payments.** Out of scope by design — WhatsApp confirm-then-pay flow stands in
  until she picks a gateway (Razorpay/UPI links).

**Deliberate simplifications to be aware of** (not defects): v0.2's en/hi/pa voice
switcher was removed — word-play *tone* (english/hinglish/hindi) replaces it, per the
"pick what reads best" instruction; the cart key moved to `bloodyphul.cart.v2`; checkout
orders still end in WhatsApp with a placeholder number (`910000000000`) from admin settings.

## 4. Division of work (modules + contracts)

| Module | Files | Depends on | Contract |
| --- | --- | --- | --- |
| Garden data | `src/lib/gardens.ts` | — | `Garden` type: colours, `shape`, petal/tilt/head params, count, dummy price |
| Scroll mapping | `src/lib/scroll.ts` | DOM section ids = garden ids | `gardenScrollState(ids) → {index, progress}`; single source of truth for camera AND active copy |
| 3D renderer | `src/components/Garden3D.tsx` | gardens, scroll, cart | Renders all stations; Bouquet calls `cart.add(id, 1)`; camera reads scroll state |
| Page orchestration | `src/components/GardenExperience.tsx` | all garden UI | Props = server-passed CMS snapshot (wordplays, taglines, prices, activeMap, comments, settings) |
| Commerce | `src/lib/cart-context.tsx`, `order.ts`, `CartDrawer/Floater/Toast`, `/checkout` | gardens + CMS prices | Cart items `{gardenId, qty}` in `localStorage["bloodyphul.cart.v2"]`; prices always resolved through provider (`activeMap`/`prices` props) |
| CMS | `src/lib/store.ts`, `src/app/api/cms/route.ts`, `/admin` | gardens ids | File-backed `data/site.json`; POST actions require `x-admin-key`; GET is public (same data the site renders) |
| Brand chrome | `TopBar`, `Loader`, `Cursor`, `MenuOverlay`, `SiteFooter` | UiProvider | Cursor choice persisted by `UiProvider` |

The seam for Claude's continuation: **B1 only touches `Garden3D.tsx` + `gardens.ts`**,
keeping every other contract frozen.

## 5. Time-boxed plan (4 half-day blocks; if only one happens, do Block 1)

- **Block 1 — Flowers that look like their names (B1).** Per-shape petal placement:
  `sun` (flat wide ring), `rose` (3 nested rings, tilted inward), `cup` (6 vertical
  petals, closed), `star` (pointed, flat), `spike` (blob stack up the stem),
  `ruffle` (2 jittered rings). Add per-shape params to `gardens.ts`. Acceptance:
  side-by-side renders of all 10 gardens recognisable without labels.
- **Block 2 — Commerce hardening.** Set real WhatsApp number + prices in admin; B3 photo
  uploads; order message review (garden names + hindi names + note); B4 WebGL fallback.
- **Block 3 — Feel.** B2 occlusion polish; camera ease on garden change (subtle dolly);
  loader shortened to asset-ready (wait for canvas first frame instead of fixed 1.9 s);
  reduced-motion media query to skip ken-burbs/floater bounce.
- **Block 4 — Ship.** Host (env: `BP_ADMIN_KEY`, `WHATSAPP` in admin settings), sitemap
  already present, OG image for garden 1, final QA pass on prod build + real phone.

## 6. Reproduce / verify

```bash
bun install
bun run build && bun run start -- -p 3001   # QA against THIS, not dev
BP_BASE=http://127.0.0.1:3001 python3 ../scripts/shoot3.py   # QA sheets → /tmp/render
# admin: POST /api/cms needs header x-admin-key (BP_ADMIN_KEY, default "phool-admin")
```

## 7. Open items for the owner

1. Real WhatsApp number, Instagram handle confirmation, and the 10 real prices.
2. Domain choice for canonical (`bloodyphul.com` is wired in `config.ts`; `.xyz` persona
   is a branding question, not a technical one).
3. Product photography: the 10 AI-generated pack shots are placeholders pending her
   own chenille photos (admin upload, B3, will replace them without code changes).
