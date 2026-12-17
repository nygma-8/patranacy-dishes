import { useEffect, useRef, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { EditorialGalleryItem } from '../content/siteContent'

const CATEGORY_LABELS: Record<EditorialGalleryItem['category'], string> = {
  weddings: 'Weddings',
  ruracio: 'Ruracio',
  corporate: 'Corporate',
  'buffet-setup': 'Buffet & Setup',
}

export default function GalleryLightbox({
  item,
  onClose,
  onPrevious,
  onNext,
}: {
  item: EditorialGalleryItem
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}) {
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrevious()
      if (event.key === 'ArrowRight') onNext()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose, onNext, onPrevious])

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) < 48) return
    if (distance > 0) onPrevious()
    else onNext()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${CATEGORY_LABELS[item.category]}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        className="relative w-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX
        }}
        onTouchEnd={onTouchEnd}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" aria-hidden="true" />
            {CATEGORY_LABELS[item.category]}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery image"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-gold-soft hover:text-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-[45vh] items-center justify-center overflow-hidden rounded-2xl bg-black/50">
          {item.mediaType === 'video' ? (
            <video
              key={item.id}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={item.alt}
              className="max-h-[70vh] w-full object-contain"
            />
          ) : (
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="max-h-[70vh] w-full rounded-2xl object-contain"
            />
          )}
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous gallery item"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-charcoal/65 text-white backdrop-blur-sm transition hover:border-gold-soft hover:text-gold-soft sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next gallery item"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-charcoal/65 text-white backdrop-blur-sm transition hover:border-gold-soft hover:text-gold-soft sm:right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 text-white">
          <h2 className="font-display text-xl font-semibold sm:text-2xl">{item.title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">{item.caption}</p>
        </div>
      </div>
    </div>
  )
}
