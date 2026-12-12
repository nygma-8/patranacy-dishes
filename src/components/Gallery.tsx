import { useState } from 'react'
import { Music2, Play, UtensilsCrossed } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import VideoLightbox from './VideoLightbox'
import {
  GALLERY_MEDIA,
  GALLERY_FILTERS,
  type GalleryFilterId,
  type GalleryMediaItem,
} from '../data/galleryMedia'
import { TIKTOK_CARDS } from '../data/tiktokCards'
import { BUSINESS } from '../config/businessConfig'

/** Curated initial slice for the ALL view (category tabs show all). */
const INITIAL_COUNT = 9

/** Focal position → Tailwind object-position utility (default: center). */
const FOCAL: Record<NonNullable<GalleryMediaItem['focalPoint']>, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
}

/**
 * Gallery card — one component for both media types so every tile shares
 * identical framing (aspect-[4/3] + object-cover), badge placement and
 * typography. Videos add a play indicator + WATCH VIDEO badge and open
 * the lightbox; images show a hover caption. A failed image/poster falls
 * back to a labelled cream placeholder — never a broken-image icon.
 */
function GalleryCard({ item, onPlay }: { item: GalleryMediaItem; onPlay: (item: GalleryMediaItem) => void }) {
  const [errored, setErrored] = useState(false)
  const focal = FOCAL[item.focalPoint ?? 'center']
  const caption = item.caption ?? item.alt

  const frame = errored ? (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-cream text-charcoal/40">
      <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
      <span className="px-4 text-center text-[0.6rem] font-semibold uppercase tracking-[0.14em]">
        Preview unavailable
      </span>
    </div>
  ) : (
    <img
      src={item.poster ?? item.src}
      alt={item.alt}
      loading="lazy"
      onError={() => setErrored(true)}
      className={`aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03] ${focal}`}
    />
  )

  const badge = (
    <span className="absolute left-3 top-3 rounded-full bg-charcoal/85 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-sm">
      {item.title}
    </span>
  )

  if (item.mediaType === 'video') {
    return (
      <button
        type="button"
        onClick={() => onPlay(item)}
        aria-label={`Play video — ${item.alt}`}
        className="group relative block w-full overflow-hidden border border-charcoal/10 bg-white text-left"
      >
        {frame}
        {badge}
        {/* Centre play indicator — clear video affordance */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/75 text-charcoal shadow-md backdrop-blur-sm transition group-hover:bg-gold group-hover:text-white"
        >
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white shadow-md">
          <Play className="h-3 w-3 fill-current" aria-hidden="true" /> Watch video
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-charcoal/0 transition duration-300 group-hover:bg-charcoal/15"
        />
      </button>
    )
  }

  return (
    <figure className="group relative overflow-hidden border border-charcoal/10 bg-white">
      {frame}
      {badge}
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-charcoal/85 to-transparent p-4 pt-10 text-xs leading-snug text-white/90 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {caption}
      </figcaption>
    </figure>
  )
}

/**
 * Recent Spreads — data-driven gallery (spec §6; refactored Dec 2026).
 *
 * One typed manifest — src/data/galleryMedia.ts — drives the filter tabs
 * and every card: uniform aspect-[4/3] framing with object-cover, one
 * card component for images and videos, per-item focal positions, shared
 * badge chrome, staggered reveal on filter change, empty-state handling
 * and error fallbacks. The ALL view opens on a curated slice of
 * `featured` items with a "Show more" reveal; category tabs show their
 * full set. Videos open the lightbox player. The TikTok showcase below
 * links @patranacy_dishes; its local clips reuse the same lightbox.
 */
export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilterId>('all')
  const [expanded, setExpanded] = useState(false)
  const [activeClip, setActiveClip] = useState<{ src: string; poster?: string; title: string } | null>(null)

  // Curated (featured) items sort first; stable sort preserves manifest order.
  const ordered = [...GALLERY_MEDIA].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  const visible = ordered.filter((item) => filter === 'all' || item.category === filter)
  // The ALL view opens on a curated slice; category tabs show their full set.
  const capped = filter === 'all' && !expanded ? visible.slice(0, INITIAL_COUNT) : visible
  const remaining = visible.length - capped.length

  const play = (item: GalleryMediaItem) =>
    setActiveClip({ src: item.src, poster: item.poster, title: item.alt })

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Recent spreads"
        title="A look at the"
        titleItalic="tables we've dressed"
        intro="Real spreads, setups and plates from Patranacy Dishes events — filter by occasion, or browse the whole collection."
        align="center"
      />

      {/* Filters */}
      <Reveal className="mt-10">
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Gallery filters">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setFilter(f.id)
                setExpanded(false)
              }}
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

      {/* Uniform card grid — one data source, aspect-[4/3] framing */}
      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center gap-3 border border-dashed border-charcoal/20 bg-cream/60 px-6 py-16 text-center">
          <UtensilsCrossed className="h-6 w-6 text-charcoal/30" aria-hidden="true" />
          <p className="text-sm text-charcoal/55">No items in this category yet — check back soon.</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capped.map((item, i) => (
            // filter-prefixed keys re-run the staggered reveal on every switch
            <Reveal key={`${filter}-${item.id}`} delay={Math.min(i * 0.04, 0.3)}>
              <GalleryCard item={item} onPlay={play} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Show more / less — the ALL view toggles the full collection */}
      {(remaining > 0 || expanded) && (
        <div className="mt-8 text-center">
          {remaining > 0 ? (
            <button type="button" onClick={() => setExpanded(true)} className="btn-outline">
              Show all
            </button>
          ) : (
            <button type="button" onClick={() => setExpanded(false)} className="btn-outline">
              Show less
            </button>
          )}
        </div>
      )}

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
            <a
              href={BUSINESS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-white underline decoration-gold-soft/60 decoration-2 underline-offset-4 transition hover:text-gold-soft sm:text-xl"
            >
              <Music2 className="h-5 w-5" aria-hidden="true" /> {BUSINESS.tiktokHandle}
              <span aria-hidden="true">→</span>
            </a>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/65">
              Setup timelapses, plating and event highlights. Tap a preview to watch the full
              story on TikTok.
            </p>

            {/* 9:16 TikTok-style preview cards — client photography + FOOD Snapshot clips */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {TIKTOK_CARDS.map((card) =>
                card.video ? (
                  <div key={card.id} className="group relative block overflow-hidden border border-white/10">
                    <img
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/5 to-charcoal/10"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setActiveClip({ src: card.video as string, poster: card.src, title: card.caption })
                      }
                      aria-label={`Play clip — ${card.caption}`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg transition group-hover:bg-gold group-hover:text-white">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-left">
                      <span>
                        <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                          Local clip
                        </span>
                        <span className="mt-1 block font-display text-sm font-semibold leading-snug text-white">
                          {card.caption}
                        </span>
                      </span>
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-white/30 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-white transition hover:border-gold hover:text-gold-soft"
                      >
                        Watch on TikTok <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <a
                    key={card.id}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${card.caption} — watch on TikTok`}
                    className="group relative block overflow-hidden border border-white/10"
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/5 to-charcoal/10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-lg transition group-hover:bg-gold group-hover:text-white"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4 text-left">
                      <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                        TikTok preview
                      </span>
                      <span className="mt-1 block font-display text-sm font-semibold leading-snug text-white">
                        {card.caption}
                      </span>
                    </span>
                  </a>
                ),
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={BUSINESS.tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <Music2 className="h-4 w-4" aria-hidden="true" /> Follow {BUSINESS.tiktokHandle}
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

      {/* Lightbox video player — gallery clips + TikTok showcase clips */}
      {activeClip && (
        <VideoLightbox
          src={activeClip.src}
          poster={activeClip.poster}
          title={activeClip.title}
          onClose={() => setActiveClip(null)}
        />
      )}
    </section>
  )
}