import Reveal from './Reveal'
import { BUSINESS, waLink } from '../config/businessConfig'

/**
 * Founder spotlight (client brief, Dec 14 2026).
 *
 * The owner's portrait moves out of the Trust & Proof carousel — that
 * carousel is event/buffet/dish proof only — into its own block (client
 * restructure Dec 14: second section, right after the Hero). Role label
 * ("Founder & Head of Catering") + a 2–3 sentence bio; the founder's
 * name is confirmed — Gladys Wairimu (Dec 14 2026). Portrait framing is
 * object-cover object-top (face-safe).
 */
export default function FounderSpotlight() {
  return (
    <section aria-label="Founder spotlight" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <div className="grid overflow-hidden border border-charcoal/12 bg-white md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* ── Portrait — face-safe framing ───────────────────── */}
          {/* md+ min-height keeps the object-top crop band tall enough
              that her whole head stays visible (and the badge clears it) */}
          <div className="relative min-h-[340px] sm:min-h-[420px] md:min-h-[520px]">
            <img
              src="/images/founder-portrait.jpeg"
              alt="Founder & head of catering, Patranacy Dishes — full-length portrait smiling on a rose-lined garden walkway"
              className="absolute inset-0 h-full w-full object-cover object-top"
              loading="lazy"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/85 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-sm">
              Founder &amp; Head of Catering
            </span>
          </div>

          {/* ── Role + bio ─────────────────────────────────────── */}
          <div className="flex flex-col justify-center gap-4 p-8 sm:p-12">
            <p className="eyebrow">Behind the kitchen</p>
            <h2 className="font-display text-2xl font-semibold leading-snug text-charcoal sm:text-3xl">
              Gladys Wairimu
            </h2>
            <p className="max-w-prose text-sm leading-relaxed text-charcoal/75">
              Patranacy Dishes is led by Gladys Wairimu — hands-on menus, led end
              to end. She designs every menu, walks every tasting, and directs
              service on the day. From intimate gatherings to 3,000-guest
              events across Nairobi, the kitchen she runs is the one that
              answers when you call.
            </p>
            <a
              href={waLink(`Hello ${BUSINESS.name}! I'd like to talk to Gladys about catering for my event.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-charcoal/80 transition hover:text-charcoal"
            >
              Talk to Gladys about your event
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}