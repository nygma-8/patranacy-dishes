import { Music2 } from 'lucide-react'
import Reveal from './Reveal'
import { BUSINESS } from '../config/businessConfig'
import { TIKTOK_CLIPS, type TikTokClip } from '../content/siteContent'

function isTikTokClipReady(clip: TikTokClip): boolean {
  const url = clip.url.trim()
  if (!url || /placeholder|todo|example/i.test(url) || !clip.thumbnail.trim() || !clip.title.trim()) {
    return false
  }

  try {
    const parsed = new URL(url)
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'www.tiktok.com' &&
      /^\/@patranacy_dishes\/video\/\d+\/?$/.test(parsed.pathname)
    )
  } catch {
    return false
  }
}

/**
 * TikTok showcase — "Follow the kitchen in motion" (redesign, Dec 14 2026).
 *
 * Replaces the old flat-charcoal block inside the gallery: a warm editorial
 * surface (bg-[#FAF7F2], stone typography, amber accents) with a clean
 * header + @patranacy_dishes CTA and owner-supplied post cards. Only exact
 * public post URLs for the account are rendered; empty and placeholder URLs
 * are ignored.
 */
export default function TikTokShowcase() {
  const clips = TIKTOK_CLIPS.filter(isTikTokClipReady)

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
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-stone-800 transition hover:border-amber-800 hover:text-amber-900"
            >
              <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.tiktokHandle} on TikTok
            </a>
          </div>
        </Reveal>

        {clips.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {clips.map((clip, i) => (
              <Reveal key={clip.url} delay={Math.min(i * 0.06, 0.24)}>
                <a
                  href={clip.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${clip.title} — watch on TikTok`}
                  className="group block overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={clip.thumbnail}
                      alt={clip.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stone-950/75 via-stone-950/35 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-900">
                      {BUSINESS.tiktokHandle}
                    </span>
                    <div className="absolute inset-x-3.5 bottom-3 text-white">
                      <h3 className="text-sm font-semibold leading-snug sm:text-[15px]">{clip.title}</h3>
                    </div>
                  </div>
                  <div className="flex min-h-11 items-center justify-between px-4 py-3 text-xs text-stone-700">
                    <span className="line-clamp-1 font-medium">Watch on TikTok</span>
                    <span className="ml-3 shrink-0 font-semibold text-amber-900">Open post →</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 border border-dashed border-stone-300 bg-white/70 px-5 py-8 text-center text-sm text-stone-700">
            TikTok clips will appear here after the owner adds verified post links.
          </p>
        )}
      </div>
    </section>
  )
}