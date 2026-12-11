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
  // PLACEHOLDER WhatsApp number (digits only, with country code).
  whatsappNumber: '254700000000',
  whatsappDisplay: '+254 700 000 000',
  // PLACEHOLDER primary telephone
  phoneDisplay: '+254 700 000 000',
  // PLACEHOLDER email
  email: 'hello@patranacydishes.co.ke',
  // PLACEHOLDER business location (client to confirm exact address)
  address: 'Nairobi, Kenya',
  // PLACEHOLDER operating hours
  hours: 'Mon – Sat · 8:00 AM – 6:00 PM',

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

// ── Metrics (spec §3) — null values render as client-to-confirm placeholders.
export const METRICS: Metric[] = [
  { label: 'Events Catered', value: null },
  { label: 'Guest Capacity', value: '3,000+', suffix: ' guests' },
  { label: 'On-Time Setup', value: null },
]

// ── Service areas (spec §9) — editable entries.
export const SERVICE_AREAS: string[] = [
  'Westlands',
  'Karen',
  'Kilimani',
  'Gigiri',
  'Runda',
  'Kiambu',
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