import { useEffect } from 'react'
import { X } from 'lucide-react'

/**
 * Video lightbox — clean modal player for gallery clips.
 * Standard controls + autoPlay + playsInline, `preload="metadata"` on
 * the <video> for fast loads. Closes on ESC, backdrop click or the X.
 */
export default function VideoLightbox({
  src,
  poster,
  title,
  onClose,
}: {
  src: string
  poster?: string
  title: string
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-4 backdrop-blur-sm sm:p-8"
    >
      <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/80 transition hover:border-gold hover:text-gold-soft"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" /> Close
          </button>
        </div>
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="max-h-[78vh] w-full border border-white/10 bg-black object-contain"
        />
        <p className="mt-3 text-center text-sm leading-snug text-white/75">{title}</p>
      </div>
    </div>
  )
}