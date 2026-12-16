import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { enquiryLink } from '../config/businessConfig'
import WhatsAppIcon from './WhatsAppIcon'

/**
 * Services by occasion (spec §4) — one visual card per event type:
 * weddings, ruracio & traditional, private milestones, corporate &
 * tenders. Card ids (svc-*) double as nav deep-link anchors. Images
 * are the client's own photography (shared with the gallery
 * manifest). Copy refresh Dec 2026.
 */
const SERVICES = [
  {
    id: 'weddings',
    enquiry: 'weddings' as const,
    title: 'Weddings',
    tag: 'WEDDING BUFFET',
    img: '/images/weddings.jpg',
    alt: 'Outdoor wedding aisle lined with petals and chairs, marquee tent under a bright sky',
    body: 'Multi-station buffets, cocktail hours, bridal service, and seamless guest flow from reception to evening bites.',
  },
  {
    id: 'ruracio',
    enquiry: 'ruracio' as const,
    title: 'Ruracio & Traditional',
    tag: 'RURACIO SPREAD',
    img: '/images/delicacies.jpg',
    alt: 'Buffet spread of rice, mixed vegetable salad, minced dish and red stew in serving trays',
    body: 'Authentic heritage dishes, live grilling stations, and warm, attentive service tailored to family customs.',
  },
  {
    id: 'private',
    enquiry: 'private-milestones' as const,
    title: 'Private Milestones',
    tag: 'NAIROBI CATERING',
    img: '/images/mukimo.jpg',
    alt: 'Decorated mukimo — mashed greens and maize — piped with yellow and red swirls',
    body: 'Birthdays, anniversaries, graduations, and home dinners served plated or family-style.',
  },
  {
    id: 'corporate',
    enquiry: 'corporate' as const,
    title: 'Corporate & Tenders',
    tag: 'CORPORATE SETUP',
    img: '/images/ready-to-serve.jpg',
    alt: 'Row of lidded stainless-steel chafing dishes on a dressed event table',
    body: 'Tea breaks, working lunches, conferences, and formal procurement workflows.',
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
          intro="Whichever way you are celebrating, the kitchen works the same way: a menu built around you and a clear quotation."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.07}>
              <article
                id={`svc-${s.id}`}
                className="group flex h-full flex-col border border-charcoal/12 bg-cream transition hover:border-gold/50"
              >
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-2 w-fit rounded-full bg-gold/15 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                    {s.tag}
                  </span>
                  <h3 className="flex min-h-[3.4rem] items-start font-display text-lg font-semibold leading-snug text-charcoal">{s.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-charcoal/65">{s.body}</p>
                  <a
                    href={enquiryLink(s.enquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold-deep transition group-hover:text-charcoal"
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