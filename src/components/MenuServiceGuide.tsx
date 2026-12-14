import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'
import { waLink } from '../config/businessConfig'

/**
 * "Menu & Service Guide" (client brief, Dec 14 2026).
 *
 * Replaces the six-card proof strip that used to sit at the top of
 * Trust & Proof. Same warm editorial system as the TikTok showcase and
 * How-it-works sections: #FAF7F2 surface, white rounded-2xl cards,
 * stone borders, amber accents. Three service-style cards (buffet /
 * plated / family-style) each with a tag, title, 2-sentence description
 * and a "Best for:" line, plus a dietary block (halal + vegetarian)
 * and a clean action link to the menu builder / WhatsApp.
 */

interface ServiceStyle {
  tag: string
  title: string
  body: string
  bestFor: string
}

const STYLES: ServiceStyle[] = [
  {
    tag: 'Buffet service',
    title: 'Spreads that keep the line moving',
    body: 'Multi-station spreads with chafing lines, garnished platters and carved-to-order additions — replenished as guests serve themselves at their own pace. Your team keeps every station full so the line never backs up.',
    bestFor: 'Weddings, ruracios & grand celebrations · 100–3,000+ guests',
  },
  {
    tag: 'Plated service',
    title: 'Course-by-course, table-set service',
    body: 'Courses leave the kitchen in sequence and reach the table at temperature, with uniformed servers timing each course. A clean, formal pace suited to conferences, banquets and tender-driven corporate events.',
    bestFor: 'Corporate & conferences, formal dinners · 50–1,000+ guests',
  },
  {
    tag: 'Family-style',
    title: 'Shared platters at every table',
    body: 'Large sharing platters placed at every table, inviting guests to serve one another the traditional way. A warm, hospitable format that mirrors how Kenyan families host.',
    bestFor: 'Ruracios, home milestones & intimate gatherings · 20–500 guests',
  },
]

interface Dietary {
  tag: string
  title: string
  body: string
}

const DIETARY: Dietary[] = [
  {
    tag: 'Halal options',
    title: 'Halal-prepared mains on request',
    body: 'Nyama choma, beef, chicken and lamb prepared halal, with separate utensils and plating on request. Flag it while quoting and the kitchen preps accordingly.',
  },
  {
    tag: 'Vegetarian & inclusive',
    title: 'Vegetarian dishes that stand alone',
    body: 'Vegetarian mains, sides and starters in their own right — not garnishes tucked into a corner of the buffet. Mixed tables get veggie-forward spreads every guest can eat.',
  },
]

export default function MenuServiceGuide() {
  return (
    <section
      id="menu-guide"
      aria-label="Menu and service guide"
      className="scroll-mt-24 border-t border-gold/20 py-16 text-stone-900 sm:py-20 lg:py-24"
      style={{
        /* Warm cream wash over the catering buffet photo (client brief,
           Dec 14 2026). The 0.92–0.96 gradient keeps every heading,
           card and button high-contrast; #FAF6F0 shows while the photo
           loads or if it fails. */
        backgroundColor: '#FAF6F0',
        backgroundImage:
          "linear-gradient(to bottom, rgba(250, 246, 240, 0.92), rgba(250, 246, 240, 0.96)), url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=2000&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ───────────────────────────────────────────── */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
              Menu &amp; Service Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
              Tailored to your table, dietary needs, and guest flow
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
              Choose how your spread is served and how dishes are adapted so every
              guest is cared for without complicating planning.
            </p>
          </div>
        </Reveal>

        {/* ── Service styles ────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STYLES.map((s, i) => (
            <Reveal key={s.tag} delay={i * 0.06} className="h-full">
              {/* Service cards carry a warm top accent bar */}
              <article className="flex h-full flex-col rounded-2xl border border-gold/25 border-t-2 border-t-amber-800/70 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                  {s.tag}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-stone-900">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">{s.body}</p>
                <p className="mt-6 border-t border-gold/20 pt-4 text-[0.66rem] font-semibold tracking-[0.12em] text-stone-500">
                  <span className="text-amber-800">Best for:</span> {s.bestFor}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ── Dietary accommodation ─────────────────────────────── */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DIETARY.map((d, i) => (
            <Reveal key={d.tag} delay={0.12 + i * 0.06} className="h-full">
              {/* Dietary cards carry a left accent + badge-style tag */}
              <article className="flex h-full flex-col rounded-2xl border border-gold/25 border-l-2 border-l-amber-800/50 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <p className="self-start rounded-full bg-amber-800/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-900">
                  {d.tag}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-stone-900">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{d.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ── Action link ───────────────────────────────────────── */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-stone-800"
            >
              Build Your Menu <span aria-hidden="true">→</span>
            </a>
            <a
              href={waLink(
                `Hello Patranacy Dishes! I'd like to ask about serving styles and dietary options for my event.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-800 transition hover:border-[#25D366] hover:text-stone-900"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              or ask about dietary needs on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}