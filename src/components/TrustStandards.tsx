import { useEffect, useState } from 'react'
import { CalendarCheck, ChevronLeft, ChevronRight, Clock, FileCheck, Landmark, MapPin, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GALLERY_MEDIA, type GalleryMediaItem } from '../data/galleryMedia'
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
  /** Category/occasion tag — the panel's eyebrow label */
  tag: string
  /** Short 4–6 word title */
  title: string
  /** Two-sentence caption: what is pictured + its reliability value */
  caption: string
  /** Concise 1-line metadata footnote */
  meta: string
  /** object-position class — keeps the subject's face in frame */
  objPos: string
  /** object-contain on cream (flyer artwork) vs object-cover (photography) */
  contain: boolean
}

const FLYER: Slide = {
  src: '/images/patranacy-brand.webp',
  alt: 'Patranacy Dishes — Est. 1979. Taste of Culture, Taste of Events. Branded buffet presentation with chicken biryani, rice pudding garnished with pistachios and almonds, candles and evergreen styling.',
  tag: 'Taste of Culture · Taste of Events',
  title: 'Our signature brand promise',
  caption:
    'The Patranacy Dishes brand in one frame — a dressed buffet presentation with biryani, rice pudding and candlelight. The same standard runs on every table we dress.',
  meta: `Patranacy Dishes · Est. ${BUSINESS.foundingYear} · Nairobi`,
  objPos: 'object-center',
  contain: true,
}

/** Carousel highlights — id + the panel's title/caption/meta copy.
 *  Captions are written against each photo's gallery alt (Dec 2026).
 *  Evening-reception + ruracio (delicacies) slides removed Dec 14 at the
 *  client's pick; slot 02 refilled with the smiling-chef service photo
 *  (at-your-service — already in Recent Spreads, client pick Dec 14). */
const HIGHLIGHTS: { id: string; title: string; caption: string; meta: string }[] = [
  {
    id: 'at-your-service',
    title: 'Smiling chef, service in motion',
    caption:
      'A smiling chef in uniform serving behind a long buffet decorated with pink flowers — the welcome your guests meet first. Friendly, uniformed service that keeps the line moving from setup to the last plate.',
    meta: 'Service & hospitality · Nairobi-wide',
  },
  {
    id: 'events',
    title: 'Buffet lines dressed and running',
    caption:
      'An outdoor buffet line with chafing dishes, garnished platters and guests mingling. Service runs from the first plate to the last.',
    meta: 'Weddings & private events · 20–3,000+ guests',
  },
  {
    id: 'ready-to-serve',
    title: 'Chafing line staged, service ready',
    caption:
      'A neat line of stainless chafing dishes, staged on a styled table and ready for service. Professional setup that opens every corporate meal on time.',
    meta: 'Corporate & conferences · LPO-ready setup',
  },
  {
    id: 'curated-buffet',
    title: 'Curated stations, plated to order',
    caption:
      'Polished chafing dishes, grilled meats, salads, candles and floral runners under a garden marquee. Stations are dressed and plated to order.',
    meta: 'Grand weddings & large events · 200–1,000+ guests',
  },
  {
    id: 'biryani',
    title: 'Signature biryani, anchor of menus',
    caption:
      'A large pot of spiced biryani with vegetables and meat, layered and fragrant. A kitchen signature that anchors every menu we build.',
    meta: 'Kitchen signature · Menu design included',
  },
]

/** Gallery focalPoint → object-position class (face-safe framing). */
const OBJ_POS: Record<NonNullable<GalleryMediaItem['focalPoint']>, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
}

const SLIDES: Slide[] = [
  FLYER,
  ...HIGHLIGHTS.flatMap(({ id, title, caption, meta }) => {
    const g = GALLERY_MEDIA.find((x) => x.id === id)
    return g
      ? [
          {
            src: g.src,
            alt: g.alt,
            tag: g.title,
            title,
            caption,
            meta,
            objPos: OBJ_POS[g.focalPoint ?? 'center'],
            contain: false,
          },
        ]
      : []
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

/**
 * Brand showcase — editorial spotlight (client brief, Dec 14 2026).
 *
 * Replaces the oversized full-width single-slide container: the photo
 * now sits in a framed 4:3/3:2 feature (rounded, offset gold accent)
 * beside a proof-note panel carrying the slide tag, a concise
 * dish/event note and ALL controls (arrows, counter, dots) — nothing
 * floats over the food. A thumbnail filmstrip below jumps between
 * slides; the active thumb gets the gold ring.
 */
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
  const slide = SLIDES[index]

  return (
    <div
      className="mx-auto max-w-5xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        {/* ── Featured frame ──────────────────────────────────── */}
        <div className="relative">
          <div aria-hidden="true" className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-lg border border-gold/50 sm:block" />
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Patranacy Dishes brand flyer and event highlights"
            className="relative overflow-hidden rounded-lg border border-charcoal/10 bg-charcoal shadow-xl"
          >
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`carousel-fade aspect-[4/3] w-full sm:aspect-[16/10] ${slide.contain ? 'bg-[radial-gradient(ellipse_at_50%_35%,#FFFDF7_0%,#F5EBD7_100%)] object-contain' : `object-cover ${slide.objPos}`}`}
            />
          </div>
        </div>

        {/* ── Proof card + controls — outside the image ──────── */}
        <div className="flex flex-col justify-center">
          <p className="eyebrow">{slide.tag}</p>
          <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-charcoal sm:text-2xl">
            {slide.title}
          </h3>
          <p className="mt-3 min-h-[5rem] text-sm leading-relaxed text-charcoal/75">{slide.caption}</p>
          <p className="mt-3 border-t border-charcoal/10 pt-3 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
            {slide.meta}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal/70 transition hover:border-gold hover:text-gold-deep"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal/70 transition hover:border-gold hover:text-gold-deep"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="ml-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal/65 tabular-nums">
              {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>
          <div className="mt-4 flex items-center gap-1.5" role="tablist" aria-label="Showcase slides">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}: ${s.tag}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-5 bg-gold' : 'w-2 bg-charcoal/25 hover:bg-charcoal/45'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Filmstrip thumbnails ─────────────────────────────── */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${s.tag}`}
            aria-current={i === index}
            className={`relative h-14 w-20 overflow-hidden rounded border transition sm:h-16 sm:w-24 ${
              i === index
                ? 'border-gold opacity-100 ring-2 ring-gold/40'
                : 'border-charcoal/15 opacity-55 hover:opacity-90'
            }`}
          >
            <img src={s.src} alt="" loading="lazy" className={`h-full w-full object-cover ${s.objPos}`} />
          </button>
        ))}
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