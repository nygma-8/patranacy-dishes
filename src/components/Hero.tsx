import Reveal from './Reveal'
import { BUSINESS, enquiryLink } from '../config/businessConfig'

/**
 * Full-bleed editorial hero (client brief, Dec 14 2026).
 *
 * The client's curated buffet photo (curated-buffet.webp — the
 * highest-res copy available, 1344×756) is the hero's background layer,
 * scoped strictly to this section, rendered crisp under object-cover.
 * Contrast is a targeted light panel behind the text column that fades
 * out to the right, so the spread stays vibrant rather than hazy. The
 * eyebrow, headline, subcopy and the three spaced CTAs sit over it; the
 * old side-column image card was removed so there is no duplicate
 * imagery.
 */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FAF8F5] pt-[4.5rem]">
      {/* ── Background layer — hero-scoped only ─────────────────── */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/curated-buffet.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        {/* Contrast — targeted, keeps the spread vibrant:
            mobile: one light uniform veil (stacked copy);
            desktop: a panel behind the text column that fades out to
            the right, leaving the buffet itself un-washed */}
        <div className="absolute inset-0 bg-[#FAF8F5]/72 sm:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-[54%] bg-[#FAF8F5]/75 sm:block" />
        <div className="absolute inset-y-0 left-[54%] hidden w-[16%] bg-gradient-to-r from-[#FAF8F5]/75 to-transparent sm:block" />
      </div>

      {/* ── Foreground content ──────────────────────────────────── */}
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-24 lg:min-h-[620px]">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Nairobi Catering · 20 to 3,000+ Guests</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-charcoal sm:text-5xl lg:text-[3.4rem]">
            Flavor that <em className="italic text-gold-deep">holds the room.</em>
          </h1>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-charcoal/80 sm:text-base">
            Generous Kenyan and continental spreads prepared fresh for weddings, ruracios,
            private milestones, and corporate gatherings across Nairobi.
          </p>
          <dl aria-label="Catering at a glance" className="mt-6 grid max-w-xl grid-cols-3 gap-2 border-y border-charcoal/15 py-3">
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-charcoal/70">Established</dt>
              <dd className="mt-1 text-xs font-bold text-charcoal sm:text-sm">Est. {BUSINESS.foundingYear}</dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-charcoal/70">Guest scale</dt>
              <dd className="mt-1 text-xs font-bold text-charcoal sm:text-sm">20–3,000+</dd>
            </div>
            <div>
              <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-charcoal/70">Coverage</dt>
              <dd className="mt-1 text-xs font-bold text-charcoal sm:text-sm">10+ Nairobi zones</dd>
            </div>
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#pricing-guide" className="btn-primary btn-sm w-full sm:w-auto">Sample Menus &amp; Pricing</a>
            <a href="#gallery" className="btn-outline btn-sm w-full bg-white/70 sm:w-auto">View Sample Spreads</a>
            <a
              href={enquiryLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa btn-sm w-full sm:w-auto"
            >
              Quick Contact on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}