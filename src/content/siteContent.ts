export interface Testimonial {
  id: string
  quote: string
  name: string
  eventCategory: string
  /** Include only when the owner has a confirmed rating to publish. */
  rating?: number
}

export interface SampleMenu {
  id: string
  title: string
  dishes: string[]
  /** Optional owner-confirmed price in KES. */
  priceKsh?: number
}

export interface TikTokClip {
  url: string
  thumbnail: string
  title: string
}

/*
 * OWNER TODO
 * - Testimonials: add a client-approved verbatim quote, approved public
 *   attribution/name, event category, and optional confirmed rating.
 * - Pricing: add owner-approved sample-menu id, title, dish names, and
 *   optional KES price; set a confirmed starting price or public PDF path.
 * - TikTok: add the exact public post URL, thumbnail path, and title for
 *   each post from @patranacy_dishes. Do not use profile links or IDs guessed
 *   from another source.
 */
export const TESTIMONIALS: Testimonial[] = []

export const SAMPLE_MENUS: SampleMenu[] = []
export const STARTING_PRICE_PLACEHOLDER: number | null = null
export const PRICING_GUIDE_PDF_PATH: string | null = null

export const TIKTOK_CLIPS: TikTokClip[] = []
