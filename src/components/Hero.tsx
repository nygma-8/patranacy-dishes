import Reveal from './Reveal'
import { BUSINESS, waLink } from '../config/businessConfig'

/**
 * Clean split-editorial hero (client brief, Dec 2026).
 *
 * Left: eyebrow + headline + subcopy + the three conversion CTAs in one
 * spaced row (Build Your Menu / View Sample Spreads / Quick Contact on
 * WhatsApp). Right: the client's high-res luxury buffet visual
 * (curated-buffet.webp) as a clean full-height panel — no gold frame,
 * no overlapping pill — closed by a dark bottom scrim for depth.
 *
 * Replaces the earlier split-screen layout with its photo-card frame and
 * floating quick-contact pill; that pill now lives in the CTA row.
 */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FAF8F5] pt-[4.5rem]">
      <div className="mx-auto grid max-w-7xl items-stretch px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ── Left: copy + spaced CTAs ──────────────────────────── */}
        <div className="flex flex-col justify-center py-14 lg:py-24 lg:pr-16">
          <Reveal>
            <p className="eyebrow">Nairobi Catering · 20 to 3,000+ Guests</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-charcoal sm:text-5xl lg:text-[3.4rem]">
              Flavor that <em className="italic text-gold-deep">holds the room.</em>
            </h1>
            <p className="mt-6 max-w-prose text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Generous Kenyan and continental spreads prepared fresh for weddings, ruracios,
              private milestones, and corporate gatherings across Nairobi.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#menu" className="btn-primary btn-sm w-full sm:w-auto">Build Your Menu</a>
              <a href="#gallery" className="btn-outline btn-sm w-full sm:w-auto">View Sample Spreads</a>
              <a
                href={waLink(`Hello ${BUSINESS.name}! I found your website and I'd like to talk about catering for my event.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa btn-sm w-full sm:w-auto"
              >
                Quick Contact on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>

        {/* ── Right: clean high-res buffet panel ────────────────── */}
        <Reveal delay={0.15} className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-0">
          <img
            src="/images/curated-buffet.webp"
            alt="Wide luxury wedding buffet under a garden marquee — polished chafing dishes, grilled meats, salads, candles and floral runners"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          {/* Dark contrast scrim — depth, echoes the carousel treatment */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/45 to-transparent"
          />
        </Reveal>
      </div>
    </section>
  )
}