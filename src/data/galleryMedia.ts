// ════════════════════════════════════════════════════════════════════
//  GALLERY MEDIA MANIFEST — the single typed data source for the
//  Recent Spreads gallery (client update, Dec 2026).
//
//  Every card — images and videos alike — is driven by this array.
//  Adding, swapping or removing items only requires editing this list;
//  Gallery.tsx renders the filter tabs and cards from it automatically.
//
//  Categories (filter tabs): weddings | ruracio | corporate | dishes | venues | videos
//  Videos use category 'videos' and additionally surface under ALL.
//  Provenance/licensing for every file lives in image-inventory.json.
// ════════════════════════════════════════════════════════════════════

export type GalleryCategory = 'weddings' | 'ruracio' | 'corporate' | 'dishes' | 'venues' | 'videos'
export type MediaType = 'image' | 'video'

export interface GalleryMediaItem {
  id: string
  /** Card badge text — the editorial tag shown top-left on every card */
  title: string
  category: GalleryCategory
  mediaType: MediaType
  /** Image path (images) or MP4 path (videos) */
  src: string
  /** Thumbnail shown for videos; undefined for images */
  poster?: string
  alt: string
  /** Optional hover caption — defaults to `alt` when omitted */
  caption?: string
  /** Focal position for object-position; defaults to center — set
   *  'top' when people/faces sit near the top of the frame */
  focalPoint?: 'center' | 'top' | 'bottom'
  /** Curated highlight — featured items sort first in the ALL view */
  featured?: boolean
}

export const GALLERY_MEDIA: GalleryMediaItem[] = [
  // ── Images (client photography, CATERING folder) ────────────────
  {
    id: 'weddings',
    title: 'WEDDING DAY',
    category: 'weddings',
    mediaType: 'image',
    src: '/images/weddings.jpg',
    alt: 'Outdoor wedding aisle lined with petals and chairs, marquee tent under a bright sky',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'at-the-venue',
    title: 'VENUE SETUP',
    category: 'weddings',
    mediaType: 'image',
    src: '/images/at-the-venue.jpg',
    alt: 'Marquee tent with navy draping, white aisle runner and set dining tables at a celebration venue',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'events',
    title: 'WEDDING BUFFET',
    category: 'weddings',
    mediaType: 'image',
    src: '/images/events.jpg',
    alt: 'Outdoor buffet line with chafing dishes, garnished platters and guests mingling',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'ready-to-serve',
    title: 'CORPORATE SETUP',
    category: 'corporate',
    mediaType: 'image',
    src: '/images/ready-to-serve.jpg',
    alt: 'Row of lidded stainless-steel chafing dishes on a dressed event table',
    focalPoint: 'center',
  },
  {
    id: 'background-dishes',
    title: 'CORPORATE SETUP',
    category: 'corporate',
    mediaType: 'image',
    src: '/images/background-dishes.jpg',
    alt: 'Stainless-steel chafing dishes with stacked plates and serving utensils ready for service',
    focalPoint: 'center',
  },
  {
    id: 'donuts',
    title: 'TEA BREAK',
    category: 'corporate',
    mediaType: 'image',
    src: '/images/donuts.jpg',
    alt: 'Trays of golden baked buns stacked on catering trays for a tea break',
    focalPoint: 'center',
  },
  {
    id: 'delicacies',
    title: 'RURACIO SPREAD',
    category: 'ruracio',
    mediaType: 'image',
    src: '/images/delicacies.jpg',
    alt: 'Buffet spread of rice, mixed vegetable salad, minced dish and red stew in serving trays',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'curated-buffet',
    title: 'CURATED BUFFET',
    category: 'weddings',
    mediaType: 'image',
    src: '/images/curated-buffet.webp',
    alt: 'Wide luxury wedding buffet under a garden marquee — polished chafing dishes, grilled meats, salads, candles and floral runners',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'evening-reception',
    title: 'EVENING RECEPTION',
    category: 'weddings',
    mediaType: 'image',
    src: '/images/evening-reception.jpeg',
    alt: 'A woman in a red dress on a stone garden path at dusk — string lights and rose beds at an evening reception',
    focalPoint: 'center',
  },
  {
    id: 'at-your-service',
    title: 'NAIROBI CATERING',
    category: 'venues',
    mediaType: 'image',
    src: '/images/at-your-service.jpg',
    alt: 'Smiling chef in uniform serving behind a long buffet decorated with pink flowers',
    focalPoint: 'top',
    featured: true,
  },
  {
    id: 'beef-stew',
    title: 'KITCHEN SIGNATURE',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/beef-stew.jpg',
    alt: 'Beef stew with carrots and potatoes simmering in a catering tray',
    focalPoint: 'center',
  },
  {
    id: 'biryani',
    title: 'KITCHEN SIGNATURE',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/biryani.jpg',
    alt: 'Large pot of spiced biryani with vegetables and meat',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'chapati',
    title: 'KITCHEN SIGNATURE',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/chapati.jpg',
    alt: 'Tall stack of golden pan-fried chapati',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'chicken-stew',
    title: 'KITCHEN SIGNATURE',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/chicken-stew.jpg',
    alt: 'Chicken pieces simmering in a rich brown sauce',
    focalPoint: 'center',
    featured: true,
  },
  {
    id: 'mahamri',
    title: 'TEA TIME',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/mahamri.jpg',
    alt: 'Tray of golden puffy mahamri — fried coconut dough triangles',
    focalPoint: 'center',
  },
  {
    id: 'uganda-dishes',
    title: 'RURACIO SPREAD',
    category: 'ruracio',
    mediaType: 'image',
    src: '/images/uganda-dishes.jpg',
    alt: 'Assorted local dishes — stews, greens, plantain and fried potatoes — in serving trays',
    focalPoint: 'center',
  },
  {
    id: 'veg-rice',
    title: 'KITCHEN SIGNATURE',
    category: 'dishes',
    mediaType: 'image',
    src: '/images/veg-rice.jpg',
    alt: 'Vegetable rice with diced carrots and peas in a foil tray',
    focalPoint: 'center',
  },
  // ── Videos (FOOD Snapshot clips, Dec 2026) — posters double as
  //    inventory-documented covers; MP4s stream with +faststart.
  {
    id: 'food-snapshot-01',
    title: 'NAIROBI CATERING',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-01-chakula-event.mp4',
    poster: '/images/food-snapshot-thumb-01.jpg',
    alt: 'Buffet trays of pilau and white rice on service at a Patranacy Dishes event',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-02',
    title: 'LIVE KITCHEN FOOTAGE',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-02-chakula-event-2.mp4',
    poster: '/images/food-snapshot-thumb-02.jpg',
    alt: 'Stacked dinner plates and serving spoons during kitchen prep',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-03',
    title: 'KITCHEN SIGNATURE',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-03-chapati-event.mp4',
    poster: '/images/food-snapshot-thumb-03.jpg',
    alt: 'Tall stack of freshly made chapati straight off the pan',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-04',
    title: 'LIVE KITCHEN FOOTAGE',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-04-church-event.mp4',
    poster: '/images/food-snapshot-thumb-04.jpg',
    alt: 'Serving line with chafing trays of curry, rice and vegetables at a church event',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-05',
    title: 'NAIROBI CATERING',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-05-church-event-2.mp4',
    poster: '/images/food-snapshot-thumb-05.jpg',
    alt: 'Garnished meat stew with a serving spoon beside yellow and green sides',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-06',
    title: 'RURACIO SPREAD',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-06-manoenos.mp4',
    poster: '/images/food-snapshot-thumb-06.jpg',
    alt: 'Chafing dish of sweet potato fries beside rice and salad trays',
    focalPoint: 'center',
  },
  {
    id: 'food-snapshot-07',
    title: 'KITCHEN SIGNATURE',
    category: 'videos',
    mediaType: 'video',
    src: '/videos/food-snapshot-07-the-event.mp4',
    poster: '/images/food-snapshot-thumb-07.jpg',
    alt: 'Tray of pilau with peas, carrots and corn ready to serve',
    focalPoint: 'center',
  },
]

/** Filter tabs — rendered from the same categories the data declares. */
export const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'ruracio', label: 'Ruracio' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'dishes', label: 'Dishes' },
  { id: 'venues', label: 'Buffets & Venues' },
  { id: 'videos', label: 'Videos' },
] as const

export type GalleryFilterId = (typeof GALLERY_FILTERS)[number]['id']