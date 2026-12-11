// ════════════════════════════════════════════════════════════════════
//  GALLERY IMAGE MANIFEST — the inventory required by guideline 3 §7.
//
//  Every entry records: description, original URL, source website,
//  intended placement, license and creator. Production images live in
//  /public/images with descriptive filenames; swap a file (same name)
//  to replace the image everywhere, or edit `src` to point elsewhere.
//
//  Licensing: all images are CC-BY / CC-BY-SA (or CC0) via Openverse —
//  free for commercial use with attribution. Attribution lines are in
//  the `credit` fields; a full source list sits in
//  src/data/image-inventory.json.
//
//  Reference-only images from guideline 2 (harusihub, prestigekitchen,
//  santuoka, wjardin, cloudinary, pengyediy, weddingwire,
//  myweddingguide) informed composition but are NOT production assets
//  (weddingwire 403'd; myweddingguide timed out).
//
//  ALL images are placeholders until the client's own event photography
//  arrives — replace the files, keep the names.
// ════════════════════════════════════════════════════════════════════

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: 'buffet' | 'wedding' | 'corporate' | 'dishes' | 'venue'
  placement: string
  source: string
  originalUrl: string
  license: string
  credit: string
  /** true = client to replace with their own photography */
  placeholder: boolean
}

export const GALLERY: GalleryImage[] = [
  {
    id: 'hero-buffet',
    src: '/images/hero-buffet.jpg',
    alt: 'Elegant catering buffet with professionally presented food',
    category: 'buffet',
    placement: 'Hero (right panel)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/36281822@N08/4457205490',
    license: 'CC BY 4.0',
    credit: 'US Army Africa',
    placeholder: true,
  },
  {
    id: 'wedding-buffet',
    src: '/images/wedding-buffet.jpg',
    alt: 'Wedding buffet with floral decor, chafing dishes and plated dining',
    category: 'wedding',
    placement: 'Gallery + Services (Weddings card)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/11121785@N00/133891501',
    license: 'CC BY 4.0',
    credit: 'Tracy Hunter',
    placeholder: true,
  },
  {
    id: 'wedding-plated',
    src: '/images/wedding-plated.jpg',
    alt: 'Elegant plated wedding dinner setting with fine table arrangement',
    category: 'wedding',
    placement: 'Gallery',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/15923063@N00/3191752970',
    license: 'CC BY 4.0',
    credit: 'CarbonNYC [in SF!]',
    placeholder: true,
  },
  {
    id: 'ruracio',
    src: '/images/ruracio.jpg',
    alt: 'Traditional Kenyan celebration spread with roasted dishes and shared platters',
    category: 'dishes',
    placement: 'Gallery + Services (Ruracio card)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/157635012@N07/47939083858',
    license: 'CC BY 4.0',
    credit: 'Artem Beliaikin',
    placeholder: true,
  },
  {
    id: 'corporate-teabreak',
    src: '/images/corporate-teabreak.jpg',
    alt: 'Corporate tea-break setup with pastries, fruit and fresh coffee',
    category: 'corporate',
    placement: 'Corporate & Tenders section',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/19762676@N00/887348977',
    license: 'CC BY 4.0',
    credit: 'austinevan',
    placeholder: true,
  },
  {
    id: 'corporate-buffet',
    src: '/images/corporate-buffet.jpg',
    alt: 'Corporate lunch buffet with labelled dishes and professional service counter',
    category: 'corporate',
    placement: 'Corporate & Tenders section + Services (Corporate card)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/21203533@N00/281723191',
    license: 'CC BY 4.0',
    credit: 'jimg944',
    placeholder: true,
  },
  {
    id: 'dish-pilau',
    src: '/images/dish-pilau.jpg',
    alt: 'Kenyan spiced pilau rice served with salad',
    category: 'dishes',
    placement: 'Gallery + menu builder (Starches)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/10559879@N00/608627954',
    license: 'CC BY-SA 4.0',
    credit: 'avlxyz',
    placeholder: true,
  },
  {
    id: 'dish-choma',
    src: '/images/dish-choma.jpg',
    alt: 'Grilled nyama choma pieces with kachumbari',
    category: 'dishes',
    placement: 'Gallery + menu builder (Proteins)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/76877398@N00/4943008359',
    license: 'CC BY-SA 4.0',
    credit: 'Ross Catrow',
    placeholder: true,
  },
  {
    id: 'dish-kachumbari',
    src: '/images/dish-kachumbari.jpg',
    alt: 'Fresh Kenyan kachumbari salad in a bowl',
    category: 'dishes',
    placement: 'Gallery + menu builder (Vegetables & Salads)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/10239508@N07/6004011506',
    license: 'CC BY 4.0',
    credit: 'mmmavocado',
    placeholder: true,
  },
  {
    id: 'dish-samosas',
    src: '/images/dish-samosas.jpg',
    alt: 'Golden samosas with chutney — tea-time bitings',
    category: 'dishes',
    placement: 'Gallery + menu builder (Tea Breaks)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/71837271@N00/8591318101',
    license: 'CC BY-SA 4.0',
    credit: 'Phoebe Lim',
    placeholder: true,
  },
  {
    id: 'gallery-chafing',
    src: '/images/gallery-chafing.jpg',
    alt: 'Chafing-dish buffet setup at an outdoor event',
    category: 'buffet',
    placement: 'Gallery + Corporate section',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/36281822@N08/4456444343',
    license: 'CC BY 4.0',
    credit: 'US Army Africa',
    placeholder: true,
  },
  {
    id: 'gallery-table',
    src: '/images/gallery-table.jpg',
    alt: 'Event table arrangement with gold cutlery and floral centrepiece',
    category: 'venue',
    placement: 'Gallery',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/36281822@N08/4457274542',
    license: 'CC BY 4.0',
    credit: 'US Army Africa',
    placeholder: true,
  },
  {
    id: 'gallery-platters',
    src: '/images/gallery-platters.jpg',
    alt: 'Shared serving platters of rice, greens and grilled proteins',
    category: 'dishes',
    placement: 'Gallery',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/10559879@N00/3482675971',
    license: 'CC BY-SA 4.0',
    credit: 'avlxyz',
    placeholder: true,
  },
  {
    id: 'why-team',
    src: '/images/why-team.jpg',
    alt: 'Catering team preparing and plating food professionally at an event',
    category: 'corporate',
    placement: 'Why Choose Us (left panel) — non-identifiable staff imagery',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/8123170@N06/8248734396',
    license: 'CC BY 4.0',
    credit: 'Port of San Diego',
    placeholder: true,
  },
  {
    id: 'private-event',
    src: '/images/private-event.jpg',
    alt: 'Intimate private event dinner table setting at dusk',
    category: 'venue',
    placement: 'Services (Private Celebrations card)',
    source: 'Flickr via Openverse',
    originalUrl: 'https://www.flickr.com/photos/90692748@N04/11491953026',
    license: 'CC BY 4.0',
    credit: 'docoverachiever',
    placeholder: true,
  }
]
