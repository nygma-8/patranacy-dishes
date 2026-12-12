import { Briefcase, Flame, Heart, Tent, Utensils } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { EVENT_FORMATS } from '../data/eventFormats'

/**
 * Capability & Scale — event formats and guest scale (client update,
 * Dec 2026). Replaces the retired "Organizations & Venues We Serve"
 * logo wall; sits right after Corporate & Tenders, before Build Your
 * Menu. Five cards mirror the wall's old 5-column desktop grid and
 * collapse to 2 columns (tablet) / 1 (mobile). Copy lives in
 * src/data/eventFormats.ts.
 */
const ICONS: Record<string, LucideIcon> = {
  intimate: Utensils,
  ruracio: Flame,
  weddings: Heart,
  corporate: Briefcase,
  venue: Tent,
}

export default function CapabilityScale() {
  return (
    <section aria-label="Capability and scale">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Capability & scale"
          title="Built for every"
          titleItalic="table size"
          align="center"
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {EVENT_FORMATS.map((f, i) => {
            const Icon = ICONS[f.id] ?? Utensils
            return (
              <Reveal key={f.id} delay={Math.min(i * 0.05, 0.25)} className="h-full">
                <div className="flex h-full flex-col border border-charcoal/12 bg-cream p-6 transition hover:border-gold/45 hover:shadow-md">
                  <Icon className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                  <h3 className="mt-4 flex min-h-[3.15rem] items-start font-display text-lg font-semibold leading-snug text-charcoal">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                    {f.guestRange}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal/65">{f.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}