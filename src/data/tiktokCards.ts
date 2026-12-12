// ════════════════════════════════════════════════════════════════════
//  TIKTOK SHOWCASE CARDS — 9:16 vertical previews built from real
//  behind-the-scenes / plating photography (client folder).
//
//  Each card opens the client's TikTok profile in a new tab. Swap the
//  crops or captions here; nothing else needs to change.
// ════════════════════════════════════════════════════════════════════

export interface TiktokCard {
  id: string
  src: string
  alt: string
  caption: string
  href: string
  /** Optional local clip (path under /videos) — plays in the lightbox; the card keeps its TikTok link */
  video?: string
}

export const TIKTOK_CARDS: TiktokCard[] = [
  {
    id: 'ruracio-setup',
    src: '/images/tiktok-ruracio-setup.jpg',
    alt: 'Chafing dishes lined up for a ruracio buffet setup',
    caption: 'Ruracio Nyama Choma & Buffet Setup',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
  },
  {
    id: 'wedding-plating',
    src: '/images/tiktok-wedding-plating.jpg',
    alt: 'Outdoor wedding buffet line with guests during plating and service',
    caption: '500-Guest Wedding Plating',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
  },
  {
    id: 'tea-break',
    src: '/images/tiktok-tea-break.jpg',
    alt: 'Trays of golden baked buns ready for a corporate tea break',
    caption: 'Corporate Tea-Break Spread',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
  },
  // ── FOOD Snapshot vertical clips (Dec 2026) — play in the lightbox,
  //    each card keeps its direct TikTok link.
  {
    id: 'kitchen-chakula-trays',
    src: '/images/food-snapshot-thumb-01.jpg',
    alt: 'Buffet trays of pilau and white rice on service',
    caption: 'Live Kitchen: Buffet Trays on Service',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
    video: '/videos/food-snapshot-01-chakula-event.mp4',
  },
  {
    id: 'kitchen-chapati-stack',
    src: '/images/food-snapshot-thumb-03.jpg',
    alt: 'Tall stack of freshly made chapati',
    caption: 'Fresh Chapati Stack — Kitchen Signature',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
    video: '/videos/food-snapshot-03-chapati-event.mp4',
  },
  {
    id: 'kitchen-sweet-potato-fries',
    src: '/images/food-snapshot-thumb-06.jpg',
    alt: 'Chafing dish of sweet potato fries beside rice and salad trays',
    caption: 'Sweet Potato Fries & Buffet Spread',
    href: 'https://www.tiktok.com/@patranacy_dishes?lang=en',
    video: '/videos/food-snapshot-06-manoenos.mp4',
  },
]