import { Download } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/**
 * "Why Choose Patranacy Dishes" — asymmetric two-column editorial
 * section (spec §4). Left: professional catering photograph
 * (/images/why-team.jpg, non-identifiable staff imagery).
 * Right: four numbered value propositions.
 */
const VALUE_PROPS = [
  {
    n: '01',
    title: 'Menus Without Borders',
    body: 'Kenyan heritage dishes alongside continental cuisine — built around your guest list, not a fixed package.',
  },
  {
    n: '02',
    title: 'Transparent Pricing & Tender Compliance',
    body: 'Clear quotations, invoicing, LPO support and corporate documentation for procurement teams.',
    extra: 'profile' as const,
  },
  {
    n: '03',
    title: 'Early Setup, Every Time',
    body: 'Professional preparation and punctual event setup — the kitchen lands before your guests do.',
  },
  {
    n: '04',
    title: 'Trusted by Families & Institutions',
    body: 'Wedding catering, ruracio celebrations, private events, NGOs and corporate functions.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        {/* Left: photography */}
        <Reveal className="relative lg:sticky lg:top-28">
          <div className="relative">
            <div aria-hidden="true" className="absolute -left-4 -top-4 h-full w-full border border-gold/50" />
            <img
              src="/images/why-team.jpg"
              alt="Catering team preparing and plating food professionally at an event"
              className="relative aspect-[3/4] w-full object-cover shadow-xl lg:aspect-[4/5]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal/45">
            Professional kitchen &amp; service — imagery to be replaced with client photography
          </p>
        </Reveal>

        {/* Right: numbered value propositions */}
        <div>
          <SectionHeading
            eyebrow="Why choose us"
            title="Why hosts keep"
            titleItalic="calling us back"
            intro="Premium catering is about more than food — it is preparation, documentation and punctuality. Here is how we work."
          />
          <ol className="mt-10 divide-y divide-charcoal/12 border-y border-charcoal/12">
            {VALUE_PROPS.map((vp, i) => (
              <Reveal key={vp.n} delay={i * 0.06}>
                <li className="grid grid-cols-[3.2rem_1fr] gap-4 py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                  <span className="font-display text-2xl font-medium text-gold/60 sm:text-3xl" aria-hidden="true">
                    {vp.n}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-charcoal sm:text-xl">{vp.title}</h3>
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-charcoal/70">{vp.body}</p>
                    {vp.extra === 'profile' && (
                      <a
                        href="/documents/patranacy-company-profile.pdf"
                        className="mt-3 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition hover:text-charcoal"
                        title="Placeholder — client to supply the PDF"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Company Profile (PDF) — placeholder
                      </a>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}