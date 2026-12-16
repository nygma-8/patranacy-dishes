import Reveal from './Reveal'
import { waLink } from '../config/businessConfig'

/**
 * "How your event comes together" — 4-step process section
 * (client brief, Dec 14 2026).
 *
 * Warm editorial styling shared with the TikTok showcase: #FAF7F2 surface,
 * white rounded-2xl cards, stone borders, amber accents. Semantic <ol>/<li>
 * with numbered badges; 1/2/4-column responsive grid. Sits between the menu
 * builder (the quote action) and Trust & Proof (the closing stats) so the
 * process explanation follows the "Build Your Menu" step.
 */

interface Step {
  num: string
  stage: string
  title: string
  body: string
  footer: string
}

const STEPS: Step[] = [
  {
    num: '01',
    stage: 'Menu & Quote',
    title: 'Pick dishes and guest scale',
    body: 'Choose starches, mains, sides, and bitings suited to a wedding, ruracio, private milestone, or corporate event. Share your estimated guest count and Nairobi location to get a clear, tailored quote.',
    footer: '20 to 3,000+ guests · Menu builder or WhatsApp',
  },
  {
    num: '02',
    stage: 'Tasting & Lock-in',
    title: 'Align flavors and final details',
    body: 'Walk through menu choices, dietary or halal preferences, and serving style—buffet, plated, or family-style—before locking in your spread. Once confirmed, quantities and event timing are set clearly so there are no last-minute surprises.',
    footer: 'Tailored menus · Clear event brief',
  },
  {
    num: '03',
    stage: 'Staging & Prep',
    title: 'Cook fresh and stage on time',
    body: 'Dishes are prepared with careful batch pacing while the team arrives ahead of schedule to set tables, linens, and stations. Everything is positioned cleanly so the space looks ready before guests start arriving.',
    footer: 'Early setup · Nairobi-wide coverage',
  },
  {
    num: '04',
    stage: 'Live Service',
    title: 'Keep spreads warm and flowing',
    body: 'Our team manages chafing heat, tray replenishments, and guest flow so tables stay well-stocked from first round to finish. Hosts can stay present with family, guests, or colleagues while service runs end to end.',
    footer: 'Attentive on-site team · LPO & eTIMS ready',
  },
]

export default function HowEventComesTogether() {
  return (
    <section
      id="how-it-works"
      aria-label="How your event comes together"
      className="border-t border-stone-200 bg-[#FAF7F2] py-16 text-stone-900 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ───────────────────────────────────────────── */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
              How it works
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
              How your event comes together
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
              A clear, steady process from first menu ideas to hot service on the day.
            </p>
          </div>
        </Reveal>

        {/* ── 4-step grid: 1 col mobile · 2 tablet · 4 desktop ─── */}
        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.num} className="flex">
              <Reveal delay={Math.min(i * 0.06, 0.24)} className="flex w-full">
                <article className="flex w-full flex-col rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  {/* Numbered badge + stage label */}
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-950 font-display text-sm font-bold text-white"
                    >
                      {step.num}
                    </span>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-800">
                      {step.stage}
                    </p>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-stone-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{step.body}</p>

                  {/* Footer line */}
                  <p className="mt-5 border-t border-stone-200/80 pt-3 text-[0.66rem] font-semibold tracking-[0.12em] text-stone-500">
                    {step.footer}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* ── Quick-action bar ─────────────────────────────────── */}
        <Reveal className="mt-10">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm sm:flex-row">
            <p className="text-center text-sm font-medium text-stone-700 sm:text-left">
              Ready to see it on your table? Start with your menu, or talk it through.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#menu"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-stone-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-stone-800"
              >
                Build Your Menu <span aria-hidden="true">→</span>
              </a>
              <a
                href={waLink(
                  `Hello! I read how your events come together — I'd like to talk about catering for my event.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-800 transition hover:border-amber-800 hover:text-amber-900"
              >
                Chat on WhatsApp <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}