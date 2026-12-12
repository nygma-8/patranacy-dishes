// ════════════════════════════════════════════════════════════════════
//  ORGANISATIONS & VENUES — logo wall data.
//
//  Logos scraped (Dec 2026) from each organisation's own website —
//  representative of the niches Patranacy Dishes serves (corporate,
//  NGOs, education, government, venues). Final client-confirmed lineup
//  replaces these entries: swap `logo` paths in /public/images/clients.
// ════════════════════════════════════════════════════════════════════

export interface ClientLogo {
  name: string
  logo: string
}

export interface ClientCategory {
  id: string
  label: string
  logos: ClientLogo[]
}

export const CLIENT_CATEGORIES: ClientCategory[] = [
  {
    id: 'corporate',
    label: 'Corporate Organizations',
    logos: [
      { name: 'Safaricom', logo: '/images/clients/safaricom.png' },
      { name: 'KCB Group', logo: '/images/clients/kcb.png' },
      { name: 'The Standard Group', logo: '/images/clients/standard.png' },
    ],
  },
  {
    id: 'ngos',
    label: 'NGOs & Foundations',
    logos: [
      { name: 'Kenya Red Cross Society', logo: '/images/clients/red-cross.png' },
      { name: 'UNICEF', logo: '/images/clients/unicef.png' },
      { name: 'AMREF', logo: '/images/clients/amref.png' },
      { name: 'World Vision Kenya', logo: '/images/clients/world-vision.png' },
    ],
  },
  {
    id: 'education',
    label: 'Educational Institutions',
    logos: [
      { name: 'University of Nairobi', logo: '/images/clients/uon.png' },
      { name: 'Strathmore University', logo: '/images/clients/strathmore.png' },
      { name: 'Mount Kenya University', logo: '/images/clients/mku.png' },
    ],
  },
  {
    id: 'government',
    label: 'Government Institutions',
    logos: [
      { name: 'Nairobi City County', logo: '/images/clients/nairobi-county.png' },
      { name: 'Kenya Tourism Board', logo: '/images/clients/tourism.png' },
      { name: 'Ministry of Health', logo: '/images/clients/health.png' },
    ],
  },
  {
    id: 'venues',
    label: 'Event Venues',
    logos: [
      { name: 'Nairobi National Museum', logo: '/images/clients/museums.png' },
      { name: 'PrideInn Paragon', logo: '/images/clients/prideinn.png' },
      { name: 'Kempinski Nairobi', logo: '/images/clients/kempinski.png' },
    ],
  },
]
