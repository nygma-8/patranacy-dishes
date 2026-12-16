// ════════════════════════════════════════════════════════════════════
//  MENU DATA — categories and dishes for the Build Your Menu builder.
//
//  Dish options only. Owner-approved sample menus and all pricing live in
//  src/content/siteContent.ts so unconfirmed prices are never displayed.
// ════════════════════════════════════════════════════════════════════

export interface MenuItem {
  id: string
  name: string
  note?: string
}

export interface MenuCategory {
  id: string
  label: string
  tagline: string
  items: MenuItem[]
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starches',
    label: 'Starches',
    tagline: 'The heart of every spread',
    items: [
      { id: 'pilau', name: 'Pilau', note: 'Coastal spiced rice' },
      { id: 'biriani', name: 'Biriani', note: 'Fragrant layered rice' },
      { id: 'mukimo', name: 'Mukimo', note: 'Mashed greens & maize — a Kenyan classic' },
      { id: 'chapati', name: 'Chapati', note: 'Hand-rolled, pan-fried layered flatbread' },
      { id: 'garlic-rice', name: 'Garlic Rice', note: 'Fragrant rice with roasted garlic' },
    ],
  },
  {
    id: 'proteins',
    label: 'Proteins',
    tagline: 'From nyama choma to the coast',
    items: [
      { id: 'nyama-choma', name: 'Prime Nyama Choma', note: 'Grilled over open fire' },
      { id: 'wet-fry-mbuzi', name: 'Wet-Fry Mbuzi', note: 'Slow-cooked goat' },
      { id: 'roast-chicken', name: 'Roast Chicken', note: 'Golden roast, juicy and tender' },
      { id: 'grilled-tilapia', name: 'Grilled Tilapia', note: 'Char-grilled whole tilapia' },
      { id: 'nile-perch', name: 'Nile Perch', note: 'Freshwater perch, grilled or fried' },
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables & Salads',
    tagline: 'Fresh, bright sides',
    items: [
      { id: 'managu', name: 'Managu', note: 'Classic green-groves' },
      { id: 'creamed-spinach', name: 'Creamed Spinach' },
      { id: 'kachumbari', name: 'Kachumbari', note: 'Tomato-onion fresh salsa' },
    ],
  },
  {
    id: 'tea-breaks',
    label: 'Tea Breaks & Bitings',
    tagline: 'For conferences and daytime events',
    items: [
      { id: 'samosas', name: 'Samosas', note: 'Crisp pastries — spiced lentil or meat' },
      { id: 'kebabs', name: 'Kebabs', note: 'Char-grilled meat skewers' },
      { id: 'mandazi', name: 'Mandazi', note: 'Sweet coconut-spiced doughnut' },
      { id: 'kenyan-coffee', name: 'Kenyan AA Coffee', note: 'Single-origin, freshly brewed' },
    ],
  },
]