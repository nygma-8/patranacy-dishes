import { useState } from 'react'
import { Music2 } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GALLERY } from '../data/galleryImages'
import { BUSINESS } from '../config/businessConfig'

/**
 * Recent Spreads — masonry-inspired gallery (spec §6).
 * CSS-columns masonry: 1 col mobile, 2 tablet, 3 desktop. Lazy-loaded
 * with descriptive alt text. Images are free-license placeholders;
 * replace files in /public/images or edit src/data/galleryImages.ts.
 * Includes the TikTok showcase card linking @patranacy_dishes.
 */
const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'dishes', label: 'Dishes' },
  { id: 'buffet', label: 'Buffets & Venues' },
] as const

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all')
  const images = GALLERY.filter((g) => filter === 'all' || g.category === filter)

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Recent spreads"
        title="A look at the"
        titleItalic="tables we've dressed"
        intro="Photography below is licensed placeholder imagery until the client's own event photographs arrive — swap any file in /public/images to update the gallery."
        align="center"
      />

      {/* Filters */}
      <Reveal className="mt-10">
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Gallery filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`rounded-full border px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.12em] transition ${
                filter === f.id
                  ? 'border-charcoal bg-charcoal text-white'
                  : 'border-charcoal/20 text-charcoal/65 hover:border-gold hover:text-gold-deep'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Masonry grid */}
      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((img, i) => (
          <Reveal key={img.id} delay={Math.min(i * 0.04, 0.3)} className="mb-5 break-inside-avoid">
            <figure className="group relative overflow-hidden border border-charcoal/10 bg-white">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-charcoal/85 to-transparent p-4 pt-10 text-xs leading-snug text-white/90 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.alt}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* ── TikTok showcase (spec §6 + guideline 3 §6) ─────────── */}
      <Reveal className="mt-14">
        <div className="relative overflow-hidden border border-charcoal/12 bg-charcoal px-6 py-10 text-center sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #FAF9F6 1px, transparent 0)',
              backgroundSize: '22px 22px',
            }}
          />
          <div className="relative">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              Follow the kitchen in motion
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Watch our spreads come together on{' '}
              <span className="italic text-gold-soft">TikTok</span>
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/65">
              Setup timelapses, plating and event highlights from {BUSINESS.tiktokHandle}. Client
              snapshots from the TikTok feed can be added here as they are approved.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={BUSINESS.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <Music2 className="h-4 w-4" aria-hidden="true" /> {BUSINESS.tiktokHandle}
              </a>
              {BUSINESS.instagramUrl && (
                <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline border-white/30 text-white hover:border-gold hover:text-gold-soft">
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}