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
  content/
    siteContent.ts      # owner-supplied testimonials, sample menus/pricing,
                        #   and verified TikTok post links
  data/
    menuItems.ts       # menu builder dish options only (no pricing)
    corporateClients.ts# parked: retired logo-wall data (client lineup TBD)
    galleryMedia.ts    # gallery manifest: single typed source — images + clips,
                       #   categories, focal points, featured flags (drives tabs/cards)
    eventFormats.ts    # Capability & Scale cards — event formats + guest ranges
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

- **Credentials & metrics** — the `CREDENTIALS` export in `businessConfig.ts`
  stays parked until certificates are supplied. The Trust & Proof stat strip
  uses the requested facts: Est. 2021, 20–3,000+ guests, 10+ Nairobi zones,
  and LPO & eTIMS readiness. No additional event-count or on-time claims are
  presented as verified.
- **Logo wall (retired Dec 2026)** — the "Organizations & Venues We Serve" grid
  was replaced by the Capability & Scale section; the scraped representative
  logos stay parked in `/public/images/clients` + `corporateClients.ts`, ready
  if the client confirms a final lineup.
- **Testimonials** — `TESTIMONIALS` in `src/content/siteContent.ts` starts
  empty, and the entire section stays hidden until approved reviews are added.
- **Pricing** — `SAMPLE_MENUS` starts empty; the starting-price placeholder and
  pricing-guide PDF path are `null`. The UI asks for a tailored quote until
  the owner supplies a confirmed price or public PDF path.
- **TikTok clips** — `TIKTOK_CLIPS` starts empty. Cards require an exact
  public post URL, thumbnail path, and title for `@patranacy_dishes`; blank,
  placeholder, and non-post URLs are not rendered.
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
4. Confirm any additional business metrics before adding them to the site
5. Client-approved testimonial quote, public attribution/name, and event
   category (optional rating only if confirmed)
6. Company profile PDF — download statements removed Dec 2026 as irrelevant;
   re-add the links if the client supplies it
7. Client-confirmed partner/venue logo lineup (wall retired Dec 2026 — scraped
   logos parked in `/public/images/clients` for a future revival)
8. ~~Actual catering photography~~ ✓ delivered (17 photos, all placed)
9. Owner-approved sample menus (id, title, dish names, optional KES price),
   confirmed starting price or public pricing-guide PDF path in
   `src/content/siteContent.ts`
10. Instagram URL (optional); each TikTok post needs its exact URL,
    thumbnail path, and title in `src/content/siteContent.ts`
11. Custom domain when ready — live on workers.dev (see Deployment)

## Deployment

Static Vite build → **Cloudflare Workers static assets** (wrangler):

```bash
npm run deploy   # build + npx wrangler deploy
```

- Config: `wrangler.jsonc` — serves `dist/`, SPA fallback to index.html.
- Live: <https://patranacy-dishes.eltechie55.workers.dev>
- GitHub: <https://github.com/nygma-8/patranacy-dishes-website>
