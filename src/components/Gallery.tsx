import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import GalleryLightbox from './GalleryLightbox'
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type EditorialGalleryFilter,
  type EditorialGalleryItem,
} from '../content/siteContent'

const INITIAL_COUNT = 6

const CATEGORY_LABELS: Record<EditorialGalleryItem['category'], string> = {
  weddings: 'Weddings',
  ruracio: 'Ruracio',
  corporate: 'Corporate',
  'buffet-setup': 'Buffet & Setup',
}

function slotClass(index: number, total: number): string {
  const base = 'col-span-12 h-full min-h-[15rem]'

  if (total >= INITIAL_COUNT) {
    if (index === 0) return `${base} md:col-span-8 md:row-span-2`
    if (index === 1 || index === 2) return `${base} md:col-span-4`

    const remainder = total % 3
    if (remainder === 1 && index >= total - 4) return `${base} md:col-span-6`
    if (remainder === 2 && index >= total - 2) return `${base} md:col-span-6`
    return `${base} md:col-span-4`
  }

  if (total === 1) return `${base} md:col-span-12`
  if (total === 2 || total === 4) return `${base} md:col-span-6`
  if (total === 3 || index < 3) return `${base} md:col-span-4`
  return `${base} md:col-span-6`
}

function GalleryCard({
  item,
  index,
  total,
  onOpen,
}: {
  item: EditorialGalleryItem
  index: number
  total: number
  onOpen: (item: EditorialGalleryItem) => void
}) {
  const [errored, setErrored] = useState(false)

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`Open ${item.title}: ${item.caption}`}
      className={`group relative block h-full w-full overflow-hidden rounded-2xl bg-charcoal text-left shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${slotClass(index, total)}`}
    >
      {errored ? (
        <div className="flex h-full min-h-[13rem] items-center justify-center bg-[#e8e2d8] px-5 text-center text-sm text-charcoal/60">
          Image preview unavailable
        </div>
      ) : (
        <img
          src={item.poster ?? item.src}
          alt={item.alt}
          loading="lazy"
          onError={() => setErrored(true)}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-charcoal/55 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" aria-hidden="true" />
        {CATEGORY_LABELS[item.category]}
      </span>

      {item.mediaType === 'video' && (
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-charcoal/50 text-white backdrop-blur-md"
        >
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
      )}

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-4 text-white sm:p-5">
        <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{item.title}</span>
        <span className="line-clamp-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
          {item.caption}
        </span>
      </span>
    </motion.button>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState<EditorialGalleryFilter>('all')
  const [expanded, setExpanded] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)

  const ordered = [...GALLERY_ITEMS].sort((a, b) => {
    if (a.id === 'curated-buffet') return -1
    if (b.id === 'curated-buffet') return 1
    return Number(!!b.featured) - Number(!!a.featured)
  })
  const visible = ordered.filter((item) => filter === 'all' || item.category === filter)
  const items = expanded ? visible : visible.slice(0, INITIAL_COUNT)
  const activeIndex = visible.findIndex((item) => item.id === activeId)
  const activeItem = activeIndex < 0 ? null : visible[activeIndex]
  const remaining = visible.length - items.length

  const moveLightbox = (direction: -1 | 1) => {
    if (activeIndex < 0) return
    const nextIndex = (activeIndex + direction + visible.length) % visible.length
    setActiveId(visible[nextIndex].id)
  }

  return (
    <section id="gallery" className="bg-[#FAF8F3] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recent spreads"
          title="A look at the"
          titleItalic="tables we've dressed"
          intro="A curated look at our food, service, and event setups."
          align="center"
        />

        <Reveal className="mt-10">
          <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Gallery filters">
            {GALLERY_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFilter(item.id)
                  setExpanded(false)
                }}
                aria-pressed={filter === item.id}
                className={`min-h-11 rounded-full border px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  filter === item.id
                    ? 'border-charcoal bg-charcoal text-white'
                    : 'border-charcoal/20 bg-white/70 text-charcoal/70 hover:border-gold hover:text-gold-deep'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        {items.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid auto-rows-[15rem] grid-cols-12 items-stretch gap-4 md:mt-10 md:auto-rows-[15rem] md:gap-6"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item, index) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={index}
                  total={items.length}
                  onOpen={(selected) => setActiveId(selected.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="mt-10 text-center text-sm text-charcoal/60">No spreads in this category yet.</p>
        )}

        {(remaining > 0 || expanded) && (
          <div className="mt-9 text-center">
            <button type="button" onClick={() => setExpanded(!expanded)} className="btn-outline">
              {expanded ? 'Show less' : filter === 'all' ? 'View full gallery' : 'Show more'}
            </button>
          </div>
        )}
      </div>

      {activeItem && (
        <GalleryLightbox
          item={activeItem}
          onClose={() => setActiveId(null)}
          onPrevious={() => moveLightbox(-1)}
          onNext={() => moveLightbox(1)}
        />
      )}
    </section>
  )
}
