import { CalendarCheck, UtensilsCrossed } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import Reveal from './Reveal'
import { BUSINESS, waLink } from '../config/businessConfig'

/**
 * Split-screen editorial hero (spec §2).
 * Right-hand image: /images/hero-buffet.jpg — elegant buffet with
 * stainless-steel chafing dishes. Swap the file to use client photos.
 */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream pt-[4.5rem]">
      {/* subtle editorial background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:py-20">
        {/* ── Left: copy ─────────────────────────────────────────── */}
        <Reveal>
          <p className="eyebrow">Nairobi · Weddings, Celebrations &amp; Corporate Catering</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-charcoal sm:text-5xl lg:text-[3.4rem]">
            Beautifully prepared food.{' '}
            <em className="italic text-gold-deep">Memorable&nbsp;occasions.</em>{' '}
            Professional service.
          </h1>
          <div className="mt-6 space-y-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            <p>
              Professional catering services for weddings, ruracio celebrations, private events
              and corporate functions.
            </p>
            <p>
              We cater for intimate gatherings of 20 guests through to large events of 3,000+
              guests.
            </p>
            <p>Service areas include Karen, Westlands, Kilimani, Kiambu, Runda and wider Nairobi.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Start Planning
            </a>
            <a href="#menu" className="btn-outline">
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" /> Build Your Menu
            </a>
          </div>
        </Reveal>

        {/* ── Right: image + floating WhatsApp quick-contact ─────── */}
        <Reveal delay={0.15} className="relative">
          <div className="relative">
            {/* gold frame accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-full w-full border border-gold/50"
            />
            <img
              src="/images/hero-buffet.jpg"
              alt="Elegant catering buffet with stainless-steel chafing dishes and professionally presented food"
              className="relative aspect-[4/3] w-full object-cover shadow-xl"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <a
            href={waLink(`Hello ${BUSINESS.name}! I found your website and I'd like to talk about catering for my event.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-wa px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-lg transition hover:bg-[#1fb457] sm:left-8"
          >
            <WhatsAppIcon className="h-4 w-4" /> Quick contact on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  )
}