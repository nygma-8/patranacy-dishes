import { useState } from 'react'
import { Music2 } from 'lucide-react'
import Reveal from './Reveal'
import VideoLightbox from './VideoLightbox'
import { TIKTOK_PREVIEWS, KITCHEN_CLIPS } from '../data/tiktokCards'
import { BUSINESS } from '../config/businessConfig'

/**
 * TikTok showcase — "Follow the kitchen in motion" (redesign, Dec 14 2026).
 *
 * Replaces the old flat-charcoal block inside the gallery: a warm editorial
 * surface (bg-[#FAF7F2], stone typography, amber accents) with a clean
 * header + @patranacy_dishes CTA, then two card rows —
 *   Row 1 · three TikTok preview cards (aspect-[4/3], bottom-only scrim,
 *          TIKTOK PREVIEW pill, caption + "Watch →" strip, links to TikTok).
 *   Row 2 · three kitchen clip cards (aspect-[4/5] object-cover — zero
 *          letterbox bars, compact dark play pill, KITCHEN CLIP label +
 *          title + caption; plays the local clip in the lightbox and keeps
 *          its direct TikTok link).
 * Media/paths are unchanged from the old showcase; copy lives in
 * tiktokCards.ts.
 */
export default function TikTokShowcase() {
  const [activeClip, setActiveClip] = useState<{ src: string; poster: string; title: string } | null>(null)

  return (
    <section id="tiktok-clips" className="border-t border-stone-200 bg-[#FAF7F2] py-16 text-stone-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Editorial header ─────────────────────────────────── */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                Behind the Scenes
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
                Watch our spreads come together on TikTok
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Short kitchen clips, buffet styling, and event prep from real Nairobi setups.
              </p>
            </div>
            <a
              href={BUSINESS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-stone-800 transition hover:border-amber-800 hover:text-amber-900"
            >
              <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.tiktokHandle} on TikTok
            </a>
          </div>
        </Reveal>

        {/* ── Row 1 · TikTok preview cards ─────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TIKTOK_PREVIEWS.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * 0.06, 0.24)}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.title} — watch on TikTok`}
                className="group block overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Bottom-only scrim for crisp title contrast */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stone-950/75 via-stone-950/35 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-900">
                    TikTok Preview
                  </span>
                  <div className="absolute inset-x-3.5 bottom-3 text-white">
                    <h3 className="text-sm font-semibold leading-snug sm:text-[15px]">{item.title}</h3>
                  </div>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-xs text-stone-600">
                  <span className="line-clamp-1">{item.caption}</span>
                  <span className="ml-3 shrink-0 font-medium text-amber-800">Watch →</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* ── Row 2 · kitchen / local clip cards ───────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {KITCHEN_CLIPS.map((clip, i) => (
            <Reveal key={clip.id} delay={Math.min(i * 0.06, 0.24)}>
              <article className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                {/* Locked aspect ratio — zero black letterbox bars */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
                  <img
                    src={clip.posterSrc}
                    alt={clip.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Compact dark play pill — no oversized white icon */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveClip({ src: clip.video, poster: clip.posterSrc, title: clip.title })
                    }
                    aria-label={`Play clip — ${clip.title}`}
                    className="absolute inset-0 flex items-center justify-center bg-stone-950/15 transition group-hover:bg-stone-950/25"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-stone-950/75 text-white shadow-sm transition group-hover:scale-105 group-hover:bg-amber-800">
                      <svg className="ml-0.5 h-4 w-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M4 2.75a.75.75 0 0 1 1.14-.64l8.5 5.25a.75.75 0 0 1 0 1.28l-8.5 5.25A.75.75 0 0 1 4 13.25v-10.5Z" />
                      </svg>
                    </span>
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                    Kitchen Clip
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-stone-900">{clip.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{clip.caption}</p>
                  <a
                    href={clip.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-amber-800 transition hover:text-amber-900"
                  >
                    Watch the full clip on TikTok <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Local clip player — same lightbox the gallery uses */}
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