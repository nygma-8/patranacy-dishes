// ════════════════════════════════════════════════════════════════════
//  TIKTOK SHOWCASE — two card sets (Dec 14 2026 redesign).
//  · TIKTOK_PREVIEWS — row 1, links straight to the TikTok profile.
//  · KITCHEN_CLIPS  — row 2, local clips that play in the lightbox;
//    each card also keeps its direct TikTok link.
//  Titles/captions/alt are written against the client photography.
//  Swap media or copy here; nothing else needs to change.
// ════════════════════════════════════════════════════════════════════

import { BUSINESS } from '../config/businessConfig'

export interface TiktokPreview {
  id: string
  src: string
  alt: string
  title: string
  caption: string
  href: string
}

export interface KitchenClip {
  id: string
  posterSrc: string
  alt: string
  title: string
  caption: string
  video: string
  href: string
}

const TIKTOK = BUSINESS.tiktokUrl

export const TIKTOK_PREVIEWS: TiktokPreview[] = [
  {
    id: 'ruracio-setup',
    src: '/images/tiktok-ruracio-setup.jpg',
    alt: 'Chafing dishes lined up for a ruracio buffet setup',
    title: 'Ruracio buffet setup',
    caption: 'Chafing dishes lined up for a ruracio spread.',
    href: TIKTOK,
  },
  {
    id: 'wedding-plating',
    src: '/images/tiktok-wedding-plating.jpg',
    alt: 'Outdoor wedding buffet line with guests during plating and service',
    title: '500-guest wedding plating',
    caption: 'Outdoor buffet line during plating and service.',
    href: TIKTOK,
  },
  {
    id: 'tea-break',
    src: '/images/tiktok-tea-break.jpg',
    alt: 'Trays of golden baked buns ready for a corporate tea break',
    title: 'Corporate tea-break spread',
    caption: 'Golden baked buns, tray-ready for service.',
    href: TIKTOK,
  },
]

export const KITCHEN_CLIPS: KitchenClip[] = [
  {
    id: 'kitchen-chakula-trays',
    posterSrc: '/images/food-snapshot-thumb-01.jpg',
    alt: 'Buffet trays of pilau and white rice on service',
    title: 'Live kitchen: buffet trays on service',
    caption: 'Pilau and white rice, straight from the line.',
    video: '/videos/food-snapshot-01-chakula-event.mp4',
    href: TIKTOK,
  },
  {
    id: 'kitchen-chapati-stack',
    posterSrc: '/images/food-snapshot-thumb-03.jpg',
    alt: 'Tall stack of freshly made chapati',
    title: 'Fresh chapati stack',
    caption: 'A kitchen signature, made to order.',
    video: '/videos/food-snapshot-03-chapati-event.mp4',
    href: TIKTOK,
  },
  {
    id: 'kitchen-sweet-potato-fries',
    posterSrc: '/images/food-snapshot-thumb-06.jpg',
    alt: 'Chafing dish of sweet potato fries beside rice and salad trays',
    title: 'Sweet potato fries & spreads',
    caption: 'Sweet potato fries beside the buffet spread.',
    video: '/videos/food-snapshot-06-manoenos.mp4',
    href: TIKTOK,
  },
]