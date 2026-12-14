// ════════════════════════════════════════════════════════════════════
//  MENU DATA — categories and dishes for the Build Your Menu builder.
//
//  NO PRICES YET: the client will supply pricing later. Each dish can
//  carry an optional `price` (string, e.g. "KES 450") — when null the
//  UI simply omits it rather than inventing a number.
// ════════════════════════════════════════════════════════════════════

export interface MenuItem {
  id: string
  name: string
  note?: string
  price?: string | null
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
      { id: 'pilau', name: 'Pilau', note: 'Coastal spiced rice', price: null },
      { id: 'biriani', name: 'Biriani', note: 'Fragrant layered rice', price: null },
      { id: 'mukimo', name: 'Mukimo', note: 'Mashed greens & maize — a Kenyan classic', price: null },
      { id: 'chapati', name: 'Chapati', note: 'Hand-rolled, pan-fried layered flatbread', price: null },
      { id: 'garlic-rice', name: 'Garlic Rice', note: 'Fragrant rice with roasted garlic', price: null },
    ],
  },
  {
    id: 'proteins',
    label: 'Proteins',
    tagline: 'From nyama choma to the coast',
    items: [
      { id: 'nyama-choma', name: 'Prime Nyama Choma', note: 'Grilled over open fire', price: null },
      { id: 'wet-fry-mbuzi', name: 'Wet-Fry Mbuzi', note: 'Slow-cooked goat', price: null },
      { id: 'roast-chicken', name: 'Roast Chicken', note: 'Golden roast, juicy and tender', price: null },
      { id: 'grilled-tilapia', name: 'Grilled Tilapia', note: 'Char-grilled whole tilapia', price: null },
      { id: 'nile-perch', name: 'Nile Perch', note: 'Freshwater perch, grilled or fried', price: null },
    ],
  },
  {
    id: 'vegetables',
    label: 'Vegetables & Salads',
    tagline: 'Fresh, bright sides',
    items: [
      { id: 'managu', name: 'Managu', note: 'Classic green-groves', price: null },
      { id: 'creamed-spinach', name: 'Creamed Spinach', price: null },
      { id: 'kachumbari', name: 'Kachumbari', note: 'Tomato-onion fresh salsa', price: null },
    ],
  },
  {
    id: 'tea-breaks',
    label: 'Tea Breaks & Bitings',
    tagline: 'For conferences and daytime events',
    items: [
      { id: 'samosas', name: 'Samosas', note: 'Crisp pastries — spiced lentil or meat', price: null },
      { id: 'kebabs', name: 'Kebabs', note: 'Char-grilled meat skewers', price: null },
      { id: 'mandazi', name: 'Mandazi', note: 'Sweet coconut-spiced doughnut', price: null },
      { id: 'kenyan-coffee', name: 'Kenyan AA Coffee', note: 'Single-origin, freshly brewed', price: null },
    ],
  },
]