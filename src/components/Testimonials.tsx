import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { TESTIMONIALS } from '../data/testimonials'

/**
 * Testimonial carousel (spec §7).
 * Cards carry star ratings, customer name and event category. Entries
 * are client-approved review snapshots (Dec 2026); a card with
 * `verified: false` shows the SAMPLE tag — see data/testimonials.ts.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = TESTIMONIALS[index]
  const go = (d: number) => setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section aria-label="Testimonials" className="border-y border-charcoal/10 bg-white/60">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="What hosts say"
          title="Words from"
          titleItalic="our tables"
          align="center"
        />

        <Reveal className="mt-10">
          <figure className="relative border border-charcoal/12 bg-cream p-7 sm:p-10">
            <Quote className="absolute right-6 top-6 h-8 w-8 text-gold/25" aria-hidden="true" />
            {!t.verified && (
              <span className="absolute left-6 top-6 rounded-full bg-gold/15 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                Sample placeholder
              </span>
            )}
            <div className="mt-8 flex justify-center gap-1" aria-label={`${t.stars} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < t.stars ? 'fill-gold text-gold' : 'text-charcoal/20'}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <blockquote className="mx-auto mt-5 max-w-2xl text-center font-display text-lg italic leading-relaxed text-charcoal/85 sm:text-xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 text-center">
              <p className="text-sm font-semibold text-charcoal">{t.name}</p>
              <p className="mt-0.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-charcoal/50">
                {t.eventCategory}
              </p>
            </figcaption>
          </figure>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal/70 transition hover:border-gold hover:text-gold-deep"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-gold' : 'w-2 bg-charcoal/20 hover:bg-charcoal/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal/70 transition hover:border-gold hover:text-gold-deep"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}