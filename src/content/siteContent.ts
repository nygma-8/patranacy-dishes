import {
  GALLERY_MEDIA as SOURCE_GALLERY_MEDIA,
  type GalleryMediaItem as SourceGalleryMediaItem,
} from '../data/galleryMedia'

export interface Testimonial {
  id: string
  quote: string
  name: string
  eventType: string
  area: string
  guestCount: number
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
// OWNER TODO: Leave empty until each review is approved for public use.
// Real items must include quote, name, eventType, area, and guestCount.
export const testimonials: Testimonial[] = []
export const TESTIMONIALS: Testimonial[] = testimonials

export const SAMPLE_MENUS: SampleMenu[] = []
export const STARTING_PRICE_PLACEHOLDER: number | null = null
export const PRICING_GUIDE_PDF_PATH: string | null = null

export const TIKTOK_CLIPS: TikTokClip[] = []

export interface PricingAnchor {
  startingPriceText: string
  startingFromKsh: number | null
  menuPdfUrl: string | null
}

export const pricingAnchor: PricingAnchor = {
  startingPriceText:
    'Custom menus tailored to your guest count and occasion — request a tailored quote within 1 working day.',
  startingFromKsh: null,
  menuPdfUrl: null,
}

export type EditorialGalleryCategory = 'weddings' | 'ruracio' | 'corporate' | 'buffet-setup'

export interface EditorialGalleryItem extends Omit<SourceGalleryMediaItem, 'category' | 'caption'> {
  category: EditorialGalleryCategory
  caption: string
}

const EDITORIAL_GALLERY_TITLES: Record<string, string> = {
  weddings: 'Wedding aisle beneath marquee',
  'at-the-venue': 'Marquee table setting',
  events: 'Outdoor buffet service',
  'ready-to-serve': 'Chafing dishes ready',
  'background-dishes': 'Serving line set',
  donuts: 'Tea-break buns',
  delicacies: 'Ruracio buffet spread',
  'curated-buffet': 'Garden marquee buffet',
  'evening-reception': 'Gladys at reception',
  'at-your-service': 'Chef at the buffet',
  'beef-stew': 'Beef stew and vegetables',
  chapati: 'Pan-fried chapati',
  'chicken-stew': 'Chicken stew',
  mahamri: 'Golden mahamri',
  'uganda-dishes': 'Local dishes buffet',
  'veg-rice': 'Vegetable rice',
  'food-snapshot-01': 'Pilau and rice',
  'food-snapshot-02': 'Plates and serving spoons',
  'food-snapshot-03': 'Fresh chapati',
  'food-snapshot-04': 'Curry, rice and vegetables',
  'food-snapshot-05': 'Meat stew and sides',
  'food-snapshot-06': 'Sweet potato fries',
  'food-snapshot-07': 'Pilau with vegetables',
}

const EDITORIAL_GALLERY_CAPTIONS: Record<string, string> = {
  weddings: 'Outdoor wedding aisle lined with petals and chairs beneath a marquee.',
  'at-the-venue': 'Marquee tent with navy draping, white aisle runner, and set tables.',
  events: 'Outdoor buffet line with chafing dishes, garnished platters, and guests.',
  'ready-to-serve': 'Lidded stainless chafing dishes on a dressed event table.',
  'background-dishes': 'Chafing dishes, stacked plates, and utensils ready for service.',
  donuts: 'Golden baked buns stacked on trays for a tea break.',
  delicacies: 'Rice, vegetable salad, minced dish, and red stew on the buffet.',
  'curated-buffet': 'Chafing dishes, grilled meats, salads, and floral runners beneath a garden marquee.',
  'evening-reception': 'Gladys Wairimu at an evening reception in a garden setting.',
  'at-your-service': 'Chef in uniform serving at a long buffet decorated with flowers.',
  'beef-stew': 'Beef stew with carrots and potatoes in a catering tray.',
  chapati: 'A tall stack of golden pan-fried chapati.',
  'chicken-stew': 'Chicken pieces simmering in a rich brown sauce.',
  mahamri: 'Golden puffy mahamri, fried coconut dough triangles, on a tray.',
  'uganda-dishes': 'Local stews, greens, plantain, and fried potatoes in serving trays.',
  'veg-rice': 'Vegetable rice with diced carrots and peas in a foil tray.',
  'food-snapshot-01': 'Buffet trays of pilau and white rice ready for service.',
  'food-snapshot-02': 'Stacked dinner plates and serving spoons during kitchen prep.',
  'food-snapshot-03': 'A tall stack of freshly made chapati.',
  'food-snapshot-04': 'Curry, rice, and vegetables on a church-event serving line.',
  'food-snapshot-05': 'Meat stew with a serving spoon beside yellow and green sides.',
  'food-snapshot-06': 'Sweet potato fries beside rice and salad trays.',
  'food-snapshot-07': 'Pilau with peas, carrots, and corn ready to serve.',
}

export const GALLERY_ITEMS: EditorialGalleryItem[] = SOURCE_GALLERY_MEDIA.map((item) => ({
  ...item,
  title: EDITORIAL_GALLERY_TITLES[item.id] ?? item.title,
  category:
    item.category === 'weddings' || item.category === 'ruracio' || item.category === 'corporate'
      ? item.category
      : 'buffet-setup',
  caption: EDITORIAL_GALLERY_CAPTIONS[item.id] ?? item.caption?.trim() ?? item.alt,
}))

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'ruracio', label: 'Ruracio' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'buffet-setup', label: 'Buffet & Setup' },
] as const

export type EditorialGalleryFilter = (typeof GALLERY_FILTERS)[number]['id']
