import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { waLink } from '../config/businessConfig'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Services — one visual card per event type (guideline 3 §4):
 * weddings, ruracio/traditional, private celebrations, corporate.
 * Images are free-license placeholders until client photography arrives.
 */
const SERVICES = [
  {
    id: 'weddings',
    title: 'Weddings',
    img: '/images/wedding-buffet.jpg',
    alt: 'Elegant wedding buffet with floral décor and plated dining',
    body: 'Full wedding catering — cocktail hours, plated or buffet service, and late-night bites. Tasting consultations available.',
  },
  {
    id: 'ruracio',
    title: 'Ruracio & Traditional Celebrations',
    img: '/images/ruracio.jpg',
    alt: 'Traditional Kenyan celebration spread with whole roasted dishes',
    body: 'Ruracio and traditional wedding catering done right — heritage menus, nyama choma stations and generous spreads for extended families.',
  },
  {
    id: 'private',
    title: 'Private Celebrations',
    img: '/images/private-event.jpg',
    alt: 'Intimate private event dinner table setting',
    body: 'Birthdays, anniversaries, graduations and home gatherings — from 20 guests, professionally run in your space.',
  },
  {
    id: 'corporate',
    title: 'Corporate & Conferences',
    img: '/images/corporate-buffet.jpg',
    alt: 'Corporate catering buffet with tea-break presentation',
    body: 'Boardroom lunches, conferences and team days with LPO support, eTIMS invoicing and tender-ready documentation.',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-y border-charcoal/10 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Our services"
          title="Catering for every"
          titleItalic="occasion"
          intro="Whichever way you are celebrating, the kitchen works the same way: a menu built around you, a clear quotation, and a team that sets up early."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.07}>
              <article className="group flex h-full flex-col border border-charcoal/12 bg-cream transition hover:border-gold/50">
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex min-h-[3.4rem] items-start font-display text-lg font-semibold leading-snug text-charcoal">{s.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-charcoal/65">{s.body}</p>
                  <a
                    href={waLink(`Hello Patranacy Dishes! I'd like to discuss catering for a ${s.title.toLowerCase().replace(' & traditional celebrations', '').replace(' & conferences', '')} event.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold-deep transition group-hover:text-charcoal"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" /> Ask about {s.title.split(' ')[0].toLowerCase()}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}