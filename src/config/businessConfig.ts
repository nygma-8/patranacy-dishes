// ════════════════════════════════════════════════════════════════════
//  BUSINESS CONFIG — single source of truth for Patranacy Dishes.
//
//  EDIT THIS FILE FIRST. Everything the site shows — brand, contacts,
//  credentials, metrics, socials — flows from here.
//
//  Fields marked PLACEHOLDER are unverified: the client has not supplied
//  them yet. Replace with real values when confirmed. Nothing else in
//  the codebase hardcodes contact details.
// ════════════════════════════════════════════════════════════════════

export interface Credential {
  label: string
  detail: string
  /** true once the client has supplied evidence (certificate, permit, etc.) */
  verified: boolean
}

export interface Metric {
  label: string
  /** null = not yet confirmed by the client; UI renders a placeholder */
  value: string | null
  suffix?: string
}

export const BUSINESS = {
  name: 'Patranacy Dishes',
  shortName: 'Patranacy',
  tagline: 'Beautifully prepared food. Memorable occasions.',
  description:
    'Professional catering services for weddings, ruracio celebrations, private events and corporate functions in Nairobi — from intimate gatherings of 20 guests to events of 3,000+.',

  // ── Contact details ──────────────────────────────────────────────
  whatsappNumber: '254799611401',
  whatsappDisplay: '+254 799 611 401',
  phoneDisplay: '+254 799 611 401',
  // PLACEHOLDER email (client to confirm)
  email: 'hello@patranacydishes.co.ke',
  // PLACEHOLDER business location (client to confirm exact address)
  address: 'Nairobi, Kenya',
  // Operating hours — client-specified "Upon Request" (Dec 2026)
  hours: 'Upon Request',

  // ── Founding year — single shared constant (client brief Dec 2026) ──
  // CONFIRMED Dec 14: Est. 2021 (client's choice over the flyer's 1979).
  // The flyer artwork (patranacy-brand.webp) still prints "Est. 1979" —
  // swap the artwork when the client supplies a 2021 version; this one
  // value drives the proof-strip card, intro copy and METRICS.
  foundingYear: '2021',

  // ── Social & brand ───────────────────────────────────────────────
  tiktokUrl: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
  tiktokHandle: '@patranacy_dishes',
  // PLACEHOLDER — add when the client supplies the profile link
  instagramUrl: '',
  instagramHandle: '',
}

/** Pre-filled WhatsApp message for the generic "WhatsApp Us" buttons. */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Patranacy Dishes! I'd like to talk about catering for my event."

/** Build a wa.me link for any pre-filled message. */
export function waLink(message?: string): string {
  const text = message ?? WHATSAPP_DEFAULT_MESSAGE
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`
}

// ── Trust credentials (spec §3) — verified flags flip when the client
//    supplies evidence. Do not add credentials that aren't listed here.
export const CREDENTIALS: Credential[] = [
  { label: 'Food Safety & Compliance', detail: 'Prepared to documented food-safety standards.', verified: false },
  { label: 'Halaal-Available Kitchen', detail: 'Halaal preparation available on request.', verified: false },
  { label: 'Certified Food Handlers', detail: 'Handlers trained and certified.', verified: false },
  { label: 'County Public Health Permit', detail: 'Nairobi County health permit.', verified: false },
  { label: 'KRA eTIMS', detail: 'eTIMS-compliant invoicing.', verified: false },
  { label: 'LPO & Tender Readiness', detail: 'Ready for LPOs, invoices and corporate tender documentation.', verified: false },
]

// ── Metrics (spec §3) — config reference only; the trust strip is
//    driven by TrustStandards PROOF. 50+ events is client-supplied and
//    featured in the strip (Dec 2026 brief); the 100% on-time figure
//    stays parked (unverified percentage). Heritage year comes from
//    BUSINESS.foundingYear. Null values render client-to-confirm.
export const METRICS: Metric[] = [
  { label: 'Events Catered', value: '50', suffix: '+' },
  { label: 'On-Time Setup', value: '100', suffix: '%' },
  { label: 'Guest Capacity', value: '3,000+', suffix: ' guests' },
  { label: 'Catering Heritage', value: `Est. ${BUSINESS.foundingYear}` },
  { label: 'Full-Service Coverage', value: 'Nairobi-Wide' },
]

// ── Service areas (spec §9) — Nairobi-focused coverage (client update,
//    Dec 2026). Editable entries.
export const SERVICE_AREAS: string[] = [
  'Westlands',
  'Karen',
  'Kilimani',
  'Gigiri',
  'Runda',
  'Kileleshwa',
  'Lavington',
  'Kasarani',
  'Thika Road',
  'Mombasa Road',
]

// ── Audience categories (spec §2 / §8).
export const EVENT_TYPES: string[] = [
  'Wedding',
  'Ruracio / Traditional celebration',
  'Private event',
  'Corporate function',
  'Conference',
  'Graduation',
  'NGO / Institutional',
]