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
]