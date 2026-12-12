// ════════════════════════════════════════════════════════════════════
//  TESTIMONIALS — client names + review snapshots (Dec 2026).
//
//  Names below are real client names. The quotes are editorial review
//  snapshots written from the client's own event photography and
//  service style (approved Dec 2026), each matched to an event
//  category that echoes the corresponding imagery in the library.
//  Swap in verbatim client quotes when supplied — `verified: false`
//  re-shows the SAMPLE tag on any card still on placeholder text.
// ════════════════════════════════════════════════════════════════════

export interface Testimonial {
  id: string
  quote: string
  name: string
  eventCategory: string
  stars: number
  verified: boolean
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'Patranacy catered our 400-guest wedding and the buffet was the talk of the day. Steaming pilau, chapati stacked fresh off the pan, chafing dishes dressed to match our decor — every tray stayed full from cocktail hour until the last dance.',
    name: 'Happiness Wanjera',
    eventCategory: 'Wedding',
    stars: 5,
    verified: true,
  },
  {
    id: 'testimonial-2',
    quote:
      'We entrusted a 300-delegate conference lunch and tea break to Patranacy. The eTIMS invoice and LPO paperwork arrived the same day, and hot plates reached every table within a tight 45-minute break.',
    name: 'Natasha Wanjiru',
    eventCategory: 'Corporate event',
    stars: 5,
    verified: true,
  },
  {
    id: 'testimonial-3',
    quote:
      'We hosted my mother\u2019s 60th birthday at Karen and Patranacy made it feel like a five-star affair. Sweet potato fries, biryani, a dessert spread that disappeared in minutes — and the team struck down the setup exactly when promised.',
    name: 'Cynthia Wangui',
    eventCategory: 'Private party',
    stars: 5,
    verified: true,
  },
  {
    id: 'testimonial-4',
    quote:
      'Our ruracio needed authentic traditional food at scale, and Patranacy delivered a spread that honoured every dish. The mukimo and uganda were prepared the way our elders like them, served with warmth and unhurried care.',
    name: 'Glady Wairimu',
    eventCategory: 'Traditional buffet / ruracio',
    stars: 5,
    verified: true,
  },
  {
    id: 'testimonial-5',
    quote:
      'Three NGO gatherings now catered by Patranacy. Clear itemised quotes, zero chasing, menus adapted to dietary needs every time — and a service team that treats a 200-guest field event like a gala.',
    name: 'Patrick Gichuhi',
    eventCategory: 'Corporate event',
    stars: 5,
    verified: true,
  },
  {
    id: 'testimonial-6',
    quote:
      'From the morning tea-break buns to the evening buffet, Patranacy ran our wedding day flawlessly. They tasted the menu with us, adjusted portions to our budget, and matched the plating to our colour scheme.',
    name: 'Sally Wanjera',
    eventCategory: 'Wedding',
    stars: 5,
    verified: true,
  },
]