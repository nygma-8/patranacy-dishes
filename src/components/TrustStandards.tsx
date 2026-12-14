import { useEffect, useState } from 'react'
import { CalendarCheck, ChevronLeft, ChevronRight, Clock, FileCheck, Landmark, MapPin, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GALLERY_MEDIA } from '../data/galleryMedia'
import { BUSINESS } from '../config/businessConfig'

/**
 * Trust & Proof (consolidated, client restructure Dec 2026).
 *
 * One section replacing the former TrustBar + WhyChooseUs +
 * CorporateTenders trio: a four-card proof strip — heritage (Est.
 * 2021), guest capacity (20–3,000+), punctual setup and LPO & eTIMS
 * readiness; no unverified percentages — followed by the client's
 * brand showcase carousel. Menu-flexibility copy lives
 * in Services; guest-scale copy in Capability & Scale — nothing
 * repeats.
 */

interface Slide {
  src: string
  alt: string
  tag: string
  /** object-contain on cream (flyer artwork) vs object-cover (photography) */
  contain: boolean
}

const FLYER: Slide = {
  src: '/images/patranacy-brand.webp',
  alt: 'Patranacy Dishes — Est. 1979. Taste of Culture, Taste of Events. Branded buffet presentation with chicken biryani, rice pudding garnished with pistachios and almonds, candles and evergreen styling.',
  tag: 'Taste of Culture · Taste of Events',
  contain: true,
}

/** Founder portrait from the Dec 12 2026 WhatsApp batch — the owner of
 *  Patranacy Dishes (not a client); humanises the showcase. Sits right
 *  after the flyer (brief: flyer stays slide 1). Cleanest portrait in
 *  the batch — the other four carry WhatsApp timestamp watermarks or
 *  phone-UI overlays. */
const FOUNDER: Slide = {
  src: '/images/founder-portrait.jpeg',
  alt: 'Founder & head of catering, Patranacy Dishes — warm smiling portrait on a plant-lined terrace',
  tag: 'Founder & Head of Catering',
  contain: false,
}

const HIGHLIGHT_IDS = ['weddings', 'events', 'at-the-venue', 'delicacies', 'curated-buffet', 'biryani']

const SLIDES: Slide[] = [
  FLYER,
  FOUNDER,
  ...HIGHLIGHT_IDS.flatMap((id) => {
    const g = GALLERY_MEDIA.find((x) => x.id === id)
    return g ? [{ src: g.src, alt: g.alt, tag: g.title, contain: false }] : []
  }),
]

const AUTOPLAY_MS = 6000

/** Proof strip — six cards (client brief Dec 2026): 50+ events
 *  catered, heritage year (BUSINESS.foundingYear — single shared
 *  constant), guest capacity (20–3,000+), on-time setup, LPO & eTIMS
 *  readiness and Nairobi-wide coverage; the 100% on-time figure stays
 *  parked — followed by the client's brand showcase carousel.
 *  Menu-flexibility copy lives in Services; guest-scale copy in
 *  Capability & Scale — nothing repeats. */
type Proof =
  | { kind: 'figure'; icon: LucideIcon; value: string; suffix?: string; label: string; detail: string }
  | { kind: 'strength'; icon: LucideIcon; title: string; body: string }

const PROOF: Proof[] = [
  {
    kind: 'figure',
    icon: CalendarCheck,
    value: '50',
    suffix: '+',
    label: 'Events created & catered',
    detail: 'Weddings, ruracios, corporate & private events',
  },
  {
    kind: 'figure',
    icon: Landmark,
    value: `Est. ${BUSINESS.foundingYear}`,
    label: 'Catering heritage',
    detail: 'Heritage menus, professionally run',
  },
  {
    kind: 'figure',
    icon: Users,
    value: '20–3,000+',
    suffix: ' guests',
    label: 'Guest capacity',
    detail: 'Scaled for intimate tables or full venues',
  },
  {
    kind: 'strength',
    icon: Clock,
    title: 'On-Time Setup',
    body: 'Staged early so service opens on time.',
  },
  {
    kind: 'strength',
    icon: FileCheck,
    title: 'LPO & eTIMS Ready',
    body: 'Structured billing for corporate & institutional buyers.',
  },
  {
    kind: 'strength',
    icon: MapPin,
    title: 'Nairobi-Wide',
    body: 'Full-service coverage — Karen, Westlands, Kilimani & wider Nairobi.',
  },
]

function BrandCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [reduce, paused])

  const go = (d: number) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length)

  return (
    <div className="relative mx-auto max-w-4xl">
      <div aria-hidden="true" className="absolute -bottom-4 -right-4 hidden h-full w-full border border-gold/50 sm:block" />
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Patranacy Dishes brand flyer and event highlights"
        className="relative overflow-hidden border border-charcoal/10 bg-charcoal shadow-xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((s, i) => (
            <div key={s.src} className="relative w-full shrink-0" aria-hidden={i !== index}>
              <img
                src={s.src}
                alt={s.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`aspect-[4/3] w-full ${s.contain ? 'bg-[radial-gradient(ellipse_at_50%_35%,#FFFDF7_0%,#F5EBD7_100%)] object-contain' : 'object-cover'}`}
              />
              {/* Dark bottom scrim — contrast for the tag pill + controls */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent"
              />
              <span className="absolute bottom-3 left-3 max-w-[52%] truncate rounded-full bg-charcoal/85 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-sm">
                {s.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Prev / next */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-white backdrop-blur-sm transition hover:bg-gold"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-white backdrop-blur-sm transition hover:bg-gold"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Slide dots + counter — bottom-right, over the scrim */}
        <div className="absolute bottom-3 right-3 flex items-center gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Showcase slides">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-5 bg-gold' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
          <span className="rounded-full bg-charcoal/60 px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.12em] text-white/85 backdrop-blur-sm">
            {index + 1} / {SLIDES.length}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function TrustStandards() {
  return (
    <section id="trust" aria-label="Trust and proof" className="border-y border-charcoal/10 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Trust & proof"
          title="Heritage, capacity &"
          titleItalic="operational strength"
          intro={`Patranacy Dishes has catered Nairobi events since ${BUSINESS.foundingYear} — tailored heritage menus, Nairobi-wide service, and procurement-ready operations.`}
          align="center"
        />

        {/* ── Proof strip: heritage, capacity, strengths ──────────── */}
        <Reveal className="mt-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROOF.map((p, i) => (
              <Reveal key={p.kind === 'figure' ? p.label : p.title} delay={i * 0.05} className="h-full">
                {p.kind === 'figure' ? (
                  <div className="rule-card flex h-full flex-col items-center justify-center gap-2 text-center">
                    <p.icon className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                    <p className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                      {p.value}
                      {p.suffix && <span className="text-lg text-gold-deep">{p.suffix}</span>}
                    </p>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-charcoal/60 sm:text-[0.68rem] sm:tracking-[0.18em]">
                      {p.label}
                    </p>
                    <p className="text-[0.7rem] leading-relaxed text-charcoal/60">{p.detail}</p>
                  </div>
                ) : (
                  <div className="rule-card flex h-full flex-col items-center justify-center gap-2 text-center">
                    <p.icon className="h-6 w-6 text-gold-deep" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-charcoal">{p.title}</h3>
                    <p className="text-[0.7rem] leading-relaxed text-charcoal/60">{p.body}</p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── Brand showcase carousel (client artwork + highlights) ── */}
        <Reveal delay={0.1} className="mt-12">
          <BrandCarousel />
        </Reveal>
      </div>
    </section>
  )
}