# Patranacy Dishes — Catering Website

Premium, conversion-focused catering website for **Patranacy Dishes** (Nairobi, Kenya),
inspired by the structure and customer journey of Nagira Catering with its own brand
identity, content and editable business configuration.

Built with **React + Vite + TypeScript + Tailwind CSS**, with lucide-react icons,
framer-motion micro-animations, and WhatsApp as the single conversion channel
(quote form + menu builder both compose pre-filled `wa.me` messages — no backend yet).

---

## Quick start

```bash
npm install        # already done if the folder came with node_modules
npm run dev        # → http://localhost:5174
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

The dev server runs on **port 5174** (see `vite.config.ts`).

## Project structure

```
public/
  images/            # production image assets (descriptive filenames)
  videos/            # FOOD Snapshot clips (H.264/AAC MP4, +faststart)
  documents/         # tender company profile PDF (when supplied)
  favicon.svg
src/
  config/
    businessConfig.ts   # ← EDIT FIRST: brand, contacts, credentials,
                        #   metrics, service areas, event types, WhatsApp link builder
  data/
    menuItems.ts       # menu builder categories/dishes (prices = null until supplied)
    testimonials.ts    # editorial review snapshots (6 real, verified) — swap
                       #   verbatim client quotes in when supplied
    corporateClients.ts# parked: retired logo-wall data (client lineup TBD)
    galleryMedia.ts    # gallery manifest: single typed source — images + clips,
                       #   categories, focal points, featured flags (drives tabs/cards)
    eventFormats.ts    # Capability & Scale cards — event formats + guest ranges
    tiktokCards.ts     # TikTok showcase data — TIKTOK_PREVIEWS + KITCHEN_CLIPS
                       #   (titles, captions, alt, media paths, TikTok links)
    image-inventory.json # sourcing/licensing inventory
  components/
    Navbar, Hero, FounderSpotlight, TrustStandards, Gallery, TikTokShowcase,
    Services, CapabilityScale, Testimonials, MenuBuilder, HowEventComesTogether,
    MenuServiceGuide, ServiceAreas, Footer, WhatsAppFab, SectionHeading, Reveal,
    VideoLightbox, WhatsAppIcon, InstagramIcon
  App.tsx / main.tsx / index.css   # design system + section flow:
                       #   hero → founder spotlight → gallery → TikTok showcase →
                       #   services → capability & scale → testimonial →
                       #   menu/quote → how it works → menu & service guide →
                       #   trust & proof → service areas & contact
                       #   (founder-first restructure, Dec 14 2026)
```

## Design system

| Token | Value |
|---|---|
| Cream | `#FAF9F6` |
| Charcoal | `#1A1A1A` |
| Warm gold | `#B8860B` (soft `#C9A227`, deep `#8F6A08`) |
| White | `#FFFFFF` |
| WhatsApp green | `#25D366` |
| Warm stone surface | `#FAF7F2` (TikTok / How-it-works / Menu-guide sections); `#FAF6F0` wash fallback |
| Amber accent | `amber-800` (`#92400E`) — eyebrow labels, tags, accent bars in the stone sections |
| Stone text | `stone-900` headings / `stone-600` body (warm sections); `charcoal` elsewhere |

Typography: **Playfair Display** (editorial headings) + **Inter** (body/UI), loaded
via Google Fonts in `index.html`.

## Placeholder policy (nothing invented)

- **Credentials & metrics** — the TrustBar credential grid was replaced (client
  update, Dec 2026) by the client's own brand artwork (`patranacy-brand.webp`,
  "PN · Est. 1979 · Taste of Culture / Taste of Events"), now the opening slide
  of a curated showcase carousel; the `CREDENTIALS` export in
  `businessConfig.ts` stays parked until certificates are supplied. The six-card
  proof strip was itself replaced Dec 14 by the **Menu & Service Guide**
  section; the heritage year renders as `Est. ${BUSINESS.foundingYear}`
  (**Est. 2021** — client correction) in the carousel flyer footnote and the
  Trust & Proof intro, and guest capacity lives in Capability & Scale + the
  guide's Best-for lines. The 50+ events / 100% on-time figures stay parked in
  `businessConfig.ts` as unverified (Dec 2026 restructure).
- **Logo wall (retired Dec 2026)** — the "Organizations & Venues We Serve" grid
  was replaced by the Capability & Scale section; the scraped representative
  logos stay parked in `/public/images/clients` + `corporateClients.ts`, ready
  if the client confirms a final lineup.
- **Testimonials** — client-approved editorial review snapshots
  (`testimonials.ts`, Dec 2026), each matched to an event category; flip
  `verified` off to re-show the SAMPLE tag while a card is still placeholder.
- **Contact details** — WhatsApp/phone are live (`+254 799 611 401`); hours are
  client-specified as "Upon Request" (Dec 2026); email, address remain
  placeholders until the client confirms.
- **Images** — all content photography is client-owned (from the client's
  `CATERING` folder + the Patranancy WhatsApp batch), optimised into
  `/public/images`; the gallery is driven by the single typed
  manifest in `galleryMedia.ts`, with sourcing/licensing in `image-inventory.json`.
  Sole exception: the Menu & Service Guide's decorative background wash
  (Unsplash buffet photo under a 92–96% cream gradient — no content role).
- **Staff imagery** — the client's own chef/service photos are used; no generated
  founder/chef portraits this phase. The founder portrait is the client's own
  photo of **Gladys Wairimu** (name confirmed Dec 14 2026) — her name heads the
  founder spotlight block.

## Information still required from the client

1. ~~WhatsApp number (and display format) + primary telephone~~ ✓ live
   (`+254 799 611 401`, wa.me builder + footer contact column)
2. Email address, physical business address (operating hours ✓ "Upon Request",
   Dec 2026)
3. Verified credentials: food-safety certificate, halaal status, food-handler
   certifications, county health permit, KRA eTIMS details
4. ~~Metrics~~ ✓ supplied (Dec 2026): 50+ events, 100% on-time setup,
   20–3,000+ capacity, Est. 2021 heritage (client correction), corporate
   formats capped at 1,000+ guests
5. ~~Real testimonials~~ ✓ names + editorial snapshots live (Dec 2026);
   swap in verbatim client quotes when supplied
6. Company profile PDF — download statements removed Dec 2026 as irrelevant;
   re-add the links if the client supplies it
7. Client-confirmed partner/venue logo lineup (wall retired Dec 2026 — scraped
   logos parked in `/public/images/clients` for a future revival)
8. ~~Actual catering photography~~ ✓ delivered (17 photos, all placed)
9. Menu pricing per dish (fill `price` in `src/data/menuItems.ts`)
10. Instagram URL (optional); more TikTok clips can be added in
    `src/data/tiktokCards.ts` (TIKTOK_PREVIEWS / KITCHEN_CLIPS)
11. Custom domain when ready — live on workers.dev (see Deployment)

## Deployment

Static Vite build → **Cloudflare Workers static assets** (wrangler):

```bash
npm run deploy   # build + npx wrangler deploy
```

- Config: `wrangler.jsonc` — serves `dist/`, SPA fallback to index.html.
- Live: <https://patranacy-dishes.eltechie55.workers.dev>
- GitHub: <https://github.com/nygma-8/patranacy-dishes-website>
