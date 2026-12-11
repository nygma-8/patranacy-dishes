// ════════════════════════════════════════════════════════════════════
//  ORGANISATIONS & VENUES (spec §8) — editable logo placeholders.
//
//  No client logos yet: each category renders as a bordered placeholder.
//  Swap `logo: null` for an imported asset path when the client supplies
//  confirmed partner logos (do not imply relationships that aren't
//  confirmed).
// ════════════════════════════════════════════════════════════════════

export interface ClientCategory {
  id: string
  label: string
  /** Path under /images/ once a real logo is supplied; null = placeholder */
  logo: string | null
}

export const CLIENT_CATEGORIES: ClientCategory[] = [
  { id: 'corporate', label: 'Corporate Organizations', logo: null },
  { id: 'ngos', label: 'NGOs', logo: null },
  { id: 'education', label: 'Educational Institutions', logo: null },
  { id: 'government', label: 'Government Institutions', logo: null },
  { id: 'venues', label: 'Event Venues', logo: null },
]