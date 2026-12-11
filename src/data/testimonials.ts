// ════════════════════════════════════════════════════════════════════
//  TESTIMONIALS — clearly-labelled SAMPLE placeholders.
//
//  These are not yet verified client feedback. Replace each entry with
//  a genuine review once the client supplies it; set `verified: true`
//  and the SAMPLE tag disappears from the card.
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
    id: 'sample-1',
    quote:
      'Sample placeholder — replace with a verified wedding client review. This card shows how a testimonial will read once real feedback arrives.',
    name: 'Client name',
    eventCategory: 'Wedding',
    stars: 5,
    verified: false,
  },
  {
    id: 'sample-2',
    quote:
      'Sample placeholder — replace with a verified corporate client review, e.g. from an LPO or conference organiser who catered with Patranacy Dishes.',
    name: 'Client name',
    eventCategory: 'Corporate function',
    stars: 5,
    verified: false,
  },
  {
    id: 'sample-3',
    quote:
      'Sample placeholder — replace with a verified ruracio or private-celebration host review in the client\u2019s own words.',
    name: 'Client name',
    eventCategory: 'Ruracio / celebration',
    stars: 5,
    verified: false,
  },
]