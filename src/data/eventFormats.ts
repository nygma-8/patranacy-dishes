// ════════════════════════════════════════════════════════════════════
//  EVENT FORMATS & GUEST SCALE — Capability & Scale section (client
//  update, Dec 2026). Replaces the retired "Organizations & Venues We
//  Serve" logo wall. Copy is client-supplied — edit here; the per-card
//  icon maps by id in components/CapabilityScale.tsx.
// ════════════════════════════════════════════════════════════════════

export interface EventFormat {
  id: string
  title: string
  /** Accent line under the title — guest range or coverage promise */
  guestRange: string
  description: string
}

export const EVENT_FORMATS: EventFormat[] = [
  {
    id: 'intimate',
    title: 'Intimate Gatherings',
    guestRange: '20–50 Guests',
    description:
      'Private home dinners, boardrooms, and family milestones with plated or family-style spreads.',
  },
  {
    id: 'ruracio',
    title: 'Ruracio & Traditional',
    guestRange: '100–500 Guests',
    description:
      'Full heritage menus, live nyama choma stations, and coordinated service for extended families.',
  },
  {
    id: 'weddings',
    title: 'Grand Weddings',
    guestRange: '200–1,000+ Guests',
    description: 'Multi-station buffets, cocktail hours, bridal party service, and late-night bites.',
  },
  {
    id: 'corporate',
    title: 'Corporate & Conferences',
    guestRange: '50–1,000+ Guests',
    description: 'Morning tea breaks, buffet lunches, LPO support, and eTIMS-compliant invoicing.',
  },
  {
    id: 'venue',
    title: 'Venue & Marquee Ready',
    guestRange: 'Nairobi-Wide',
    description:
      'Self-contained mobile setups—chafing dishes, serving lines, and uniformed staff across Karen, Westlands, Kilimani, and wider Nairobi.',
  },
]