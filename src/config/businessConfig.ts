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

const PHONE_DISPLAY = '+254 799 611 401'
const WHATSAPP_NUMBER = '254799611401'

export const BUSINESS = {
  name: 'Patranacy Dishes',
  shortName: 'Patranacy',
  tagline: 'Beautifully prepared food. Memorable occasions.',
  description:
    'Professional catering services for weddings, ruracio celebrations, private events and corporate functions in Nairobi — from intimate gatherings of 20 guests to events of 3,000+.',

  // ── Contact details ──────────────────────────────────────────────
  whatsappNumber: WHATSAPP_NUMBER,
  phoneDisplay: PHONE_DISPLAY,
  // PLACEHOLDER email (client to confirm)
  email: 'hello@patranacydishes.co.ke',
  // PLACEHOLDER business location (client to confirm exact address)
  address: 'Nairobi, Kenya',
  // Operating hours — configurable for public contact details.
  hours: 'Mon–Sat: 8:00 AM – 6:00 PM · Event-day support 24/7',

  // ── Founding year — single shared constant (client brief Dec 2026) ──
  // CONFIRMED Dec 14: Est. 2021 (client's choice over the flyer's 1979).
  // The flyer artwork (patranacy-brand.webp) still prints "Est. 1979" —
  // swap the artwork when the client supplies a 2021 version; this one
  // value drives the proof-strip card, intro copy and METRICS.
  foundingYear: '2021',

  // ── Social & brand ───────────────────────────────────────────────
  tiktokUrl: 'https://www.tiktok.com/@patranacy_dishes',
  tiktokHandle: '@patranacy_dishes',
  // PLACEHOLDER — add when the client supplies the profile link
  instagramUrl: '',
  instagramHandle: '',
}

export const ENQUIRY_MESSAGES = {
  weddings: "Hello Patranacy Dishes! I'd like to enquire about catering for my wedding.",
  ruracio: "Hello Patranacy Dishes! I'd like to enquire about catering for a ruracio or traditional celebration.",
  'private-milestones':
    "Hello Patranacy Dishes! I'd like to enquire about catering for a private milestone.",
  corporate:
    "Hello Patranacy Dishes! I'd like to enquire about corporate catering and LPO/eTIMS requirements.",
  general: "Hello Patranacy Dishes! I'd like to talk about catering for my event.",
} as const

export type EnquiryContext = keyof typeof ENQUIRY_MESSAGES

/** Build a wa.me link with a contextual or custom pre-filled message. */
export function waLink(message: string = ENQUIRY_MESSAGES.general): string {
  const text = message
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function enquiryLink(context: EnquiryContext): string {
  return waLink(ENQUIRY_MESSAGES[context])
}

export function phoneLink(): string {
  return `tel:${BUSINESS.phoneDisplay.replace(/[^\d+]/g, '')}`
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