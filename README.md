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
  documents/         # tender company profile PDF (when supplied)
  favicon.svg
src/
  config/
    businessConfig.ts   # ← EDIT FIRST: brand, contacts, credentials,
                        #   metrics, service areas, event types, WhatsApp link builder
  data/
    menuItems.ts       # menu builder categories/dishes (prices = null until supplied)
    testimonials.ts    # SAMPLE placeholders — flip `verified` when real
    corporateClients.ts# logo-placeholder categories
    galleryImages.ts   # image manifest: source, license, credit, placement
    image-inventory.json # full sourcing/licensing inventory
  components/
    Navbar, Hero, TrustBar, WhyChooseUs, Services, CorporateTenders,
    MenuBuilder, Gallery (+ TikTok showcase), Testimonials, QuoteForm,
    Footer, WhatsAppFab, SectionHeading, Reveal, WhatsAppIcon, InstagramIcon
  App.tsx / main.tsx / index.css   # design system lives in index.css + tailwind.config.js
```

## Design system

| Token | Value |
|---|---|
| Cream | `#FAF9F6` |
| Charcoal | `#1A1A1A` |
| Warm gold | `#B8860B` (soft `#C9A227`, deep `#8F6A08`) |
| White | `#FFFFFF` |
| WhatsApp green | `#25D366` |

Typography: **Playfair Display** (editorial headings) + **Inter** (body/UI), loaded
via Google Fonts in `index.html`.

## Placeholder policy (nothing invented)

- **Credentials & metrics** — `businessConfig.ts` entries carry `verified: false` /
  `value: null`; the UI shows "evidence pending" / "figure to be confirmed" markers.
- **Testimonials** — labelled SAMPLE placeholders in `testimonials.ts`.
- **Contact details** — phone/email/address/hours are placeholders until the client
  confirms; the WhatsApp number `254700000000` is an obvious placeholder.
- **Images** — all CC-BY/CC-BY-SA via Openverse (see `galleryImages.ts` +
  `image-inventory.json`); every file is a like-for-like swap for client photography.
- **No founder/chef portrait** this phase (per guideline 3) — staff imagery is
  non-identifiable (hands/prep shots).

## Information still required from the client

1. WhatsApp number (and display format) + primary telephone
2. Email address, physical business address, operating hours
3. Verified credentials: food-safety certificate, halaal status, food-handler
   certifications, county health permit, KRA eTIMS details
4. Metrics: events catered to date, typical guest capacity, setup-time promise
5. Real testimonials (names, event categories, quotes) to replace the samples
6. Company profile PDF (→ `public/documents/patranacy-company-profile.pdf`)
7. Confirmed partner/venue logos for the "Organizations & Venues We Serve" grid
8. Actual catering photography (hero, team, dishes, events) — replace files in
   `public/images/`, keeping the names
9. Menu pricing per dish (fill `price` in `src/data/menuItems.ts`)
10. Instagram URL (optional) and 2–3 TikTok snapshots for the showcase section
11. Domain/deploy target when ready (Workers/Pages) — not deployed yet

## Deployment (when approved)

Static Vite build → any static host or Cloudflare Workers static assets:

```bash
npm run build
# dist/ is the deployable artifact (SPA — configure fallback to index.html)
```
