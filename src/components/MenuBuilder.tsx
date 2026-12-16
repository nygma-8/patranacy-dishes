import { useMemo, useState } from 'react'
import { Check, RotateCcw, Send, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppIcon from './WhatsAppIcon'
import { MENU_CATEGORIES } from '../data/menuItems'
import { EVENT_TYPES, enquiryLink, waLink } from '../config/businessConfig'
import {
  PRICING_GUIDE_PDF_PATH,
  SAMPLE_MENUS,
  STARTING_PRICE_PLACEHOLDER,
} from '../content/siteContent'

interface FormState {
  name: string
  phone: string
  email: string
  guests: string
  date: string
  location: string
  eventType: string
  notes: string
}

const EMPTY_FORM: FormState = { name: '', phone: '', email: '', guests: '', date: '', location: '', eventType: '', notes: '' }

/**
 * Build Your Menu & Quotation Request (spec §5 + §6; consolidated in
 * the Dec 2026 restructure — the standalone quote form was folded in:
 * name/phone/email capture now lives here, and the WhatsApp message
 * carries it).
 *
 * Works, not just looks interactive: multi-select dishes across category
 * tabs, enter event details, and the button generates a formatted
 * WhatsApp message (deep link) containing the selected dishes, guest
 * count, event type, date, location and requirements.
 *
 * Owner-supplied sample menus and confirmed pricing are read from
 * src/content/siteContent.ts; no dish prices are guessed here.
 */
export default function MenuBuilder() {
  const [activeCat, setActiveCat] = useState(MENU_CATEGORIES[0].id)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | 'dishes', string>>>({})
  const [sent, setSent] = useState(false)

  const toggle = (id: string) => {
    setSent(false)
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedByCategory = useMemo(
    () =>
      MENU_CATEGORIES.map((cat) => ({
        ...cat,
        picked: cat.items.filter((it) => selected.has(it.id)),
      })),
    [selected],
  )

  /** Flat list of selected dish names — feeds the summary bar. */
  const selectedNames = useMemo(
    () => selectedByCategory.flatMap((c) => c.picked.map((p) => p.name)),
    [selectedByCategory],
  )

  const buildMessage = (): string => {
    const lines: string[] = ['Hello Patranacy Dishes! 👋', '', "I'd like to request a catering quote.", '']
    const menuLines = selectedByCategory
      .filter((c) => c.picked.length > 0)
      .map((c) => `• ${c.label}: ${c.picked.map((p) => p.name).join(', ')}`)
    if (menuLines.length) {
      lines.push('SELECTED MENU', ...menuLines, '')
    }
    lines.push('EVENT DETAILS')
    if (form.name.trim()) lines.push(`• Name: ${form.name.trim()}`)
    if (form.phone.trim()) lines.push(`• Phone: ${form.phone.trim()}`)
    if (form.email.trim()) lines.push(`• Email: ${form.email.trim()}`)
    if (form.guests) lines.push(`• Guests: ~${form.guests}`)
    if (form.eventType) lines.push(`• Event type: ${form.eventType}`)
    if (form.date) lines.push(`• Date: ${form.date}`)
    if (form.location) lines.push(`• Location: ${form.location}`)
    if (form.notes.trim()) lines.push(`• Notes: ${form.notes.trim()}`)
    return lines.join('\n')
  }

  const validate = (): boolean => {
    const e: typeof errors = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (!form.phone.trim()) e.phone = 'Add a phone number so we can reply.'
    else if (form.phone.replace(/\D/g, '').length < 9) e.phone = 'That phone number looks short.'
    if (selected.size === 0 && !form.guests) e.dishes = 'Select at least one dish, or add your guest count below.'
    if (!form.guests) e.guests = 'Guest count is required.'
    else if (Number(form.guests) < 1 || Number(form.guests) > 10000) e.guests = 'Enter a realistic guest count (1–10,000).'
    if (!form.date) e.date = 'Please choose an event date.'
    if (!form.location.trim()) e.location = 'Where is the event held?'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = () => {
    if (!validate()) return
    window.open(waLink(buildMessage()), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const reset = () => {
    setSelected(new Set())
    setForm(EMPTY_FORM)
    setErrors({})
    setSent(false)
  }

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const pricingMessage =
    STARTING_PRICE_PLACEHOLDER !== null
      ? `Starting from KSh ${new Intl.NumberFormat('en-KE').format(STARTING_PRICE_PLACEHOLDER)}`
      : PRICING_GUIDE_PDF_PATH
        ? 'See the owner-provided pricing guide.'
        : 'Request a tailored quote'

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Custom quotations"
        title="Turn your menu into a"
        titleItalic="clear quote"
        intro="Select your dishes, share your guest count and Nairobi location, and send your brief straight to our team on WhatsApp."
        align="center"
      />

      <Reveal className="mx-auto mt-8 max-w-4xl">
        <div id="pricing-guide" className="scroll-mt-24 border border-gold/30 bg-[#FAF7F2] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-charcoal">Sample Menus &amp; Pricing Guide</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/75">
              {pricingMessage} — pricing depends on selected dishes, guest count and service needs.
            </p>
            {SAMPLE_MENUS.length > 0 && (
              <ul className="mt-3 space-y-1 text-sm text-charcoal/80">
                {SAMPLE_MENUS.map((menu) => (
                  <li key={menu.id}>
                    <span className="font-semibold">{menu.title}:</span> {menu.dishes.join(', ')}
                    {menu.priceKsh !== undefined && ` — KSh ${new Intl.NumberFormat('en-KE').format(menu.priceKsh)}`}
                  </li>
                ))}
              </ul>
            )}
            {PRICING_GUIDE_PDF_PATH && (
              <a
                href={PRICING_GUIDE_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-gold-deep underline underline-offset-2"
              >
                Open pricing guide (PDF)
              </a>
            )}
          </div>
          <a
            href={enquiryLink('general')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa mt-4 shrink-0 sm:mt-0"
          >
            Request a tailored quote
          </a>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <div className="grid gap-8 border border-charcoal/12 bg-white/70 p-5 sm:p-8 lg:grid-cols-[6fr_5fr] lg:gap-12">
          {/* ── Left: category tabs + dish checkboxes ────────────── */}
          <div>
            <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-2">
              {MENU_CATEGORIES.map((cat) => {
                const count = cat.items.filter((it) => selected.has(it.id)).length
                const active = activeCat === cat.id
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat.id)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition ${
                      active
                        ? 'border-charcoal bg-charcoal text-white'
                        : 'border-charcoal/20 bg-transparent text-charcoal/70 hover:border-gold hover:text-gold-deep'
                    }`}
                  >
                    {cat.label}
                    {count > 0 && (
                      <span
                        className={`inline-flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full px-1 text-[0.6rem] ${
                          active ? 'bg-gold text-charcoal' : 'bg-gold/20 text-gold-deep'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {selectedByCategory
              .filter((c) => c.id === activeCat)
              .map((cat) => (
                <div key={cat.id} role="tabpanel" className="mt-6">
                  <p className="text-xs italic text-charcoal/55">{cat.tagline}</p>
                  <ul className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10">
                    {cat.items.map((item) => {
                      const on = selected.has(item.id)
                      return (
                        <li key={item.id}>
                          <label
                            className={`flex cursor-pointer items-center gap-3.5 px-2 py-3.5 transition ${
                              on ? 'bg-gold/8' : 'hover:bg-charcoal/4'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={on}
                              onChange={() => toggle(item.id)}
                              className="peer sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`flex h-5 w-5 shrink-0 items-center justify-center border transition ${
                                on ? 'border-gold-deep bg-gold-deep text-white' : 'border-charcoal/30 bg-white text-transparent'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                            <span className="flex-1">
                              <span className={`block text-sm font-medium ${on ? 'text-charcoal' : 'text-charcoal/80'}`}>
                                {item.name}
                              </span>
                              {item.note && <span className="block text-[0.7rem] text-charcoal/50">{item.note}</span>}
                            </span>
                          </label>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-charcoal/60" aria-live="polite">
                <Sparkles className="mr-1 inline h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {selected.size === 0
                  ? 'No dishes selected yet.'
                  : `${selected.size} dish${selected.size > 1 ? 'es' : ''} selected across ${selectedByCategory.filter((c) => c.picked.length).length} course${selectedByCategory.filter((c) => c.picked.length).length > 1 ? 's' : ''}.`}
              </p>
              {selected.size > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-charcoal/65 transition hover:text-charcoal"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Clear selection
                </button>
              )}
            </div>
            {errors.dishes && <p className="mt-2 text-xs font-medium text-red-700">{errors.dishes}</p>}

            {/* Compact selection summary — sticky quick-jump to the event form */}
            {selected.size > 0 && (
              <div
                className="sticky bottom-3 z-10 mt-4 flex items-center justify-between gap-3 border border-gold/50 bg-charcoal px-4 py-3 shadow-xl"
                role="status"
              >
                <p className="min-w-0 flex-1 text-xs leading-snug text-white/80">
                  <span className="font-semibold uppercase tracking-[0.1em] text-gold-soft">
                    {selected.size} selected:
                  </span>{' '}
                  {selectedNames.slice(0, 4).join(', ')}
                  {selectedNames.length > 4 && (
                    <span className="text-white/50"> +{selectedNames.length - 4} more</span>
                  )}
                </p>
                <a
                  href="#mb-event"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-gold px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-charcoal transition hover:bg-gold-soft"
                >
                  Your event ↓
                </a>
              </div>
            )}
          </div>

          {/* ── Right: event details + WhatsApp submit ──────────── */}
          <div className="flex flex-col">
            <h3 id="mb-event" className="scroll-mt-28 font-display text-xl font-semibold text-charcoal">Your event</h3>
            <p className="mt-1 text-xs text-charcoal/55">
              These details are woven into the WhatsApp message so the kitchen can quote accurately.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mb-name" className="label-sm">Your name *</label>
                <input
                  id="mb-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Wanjiku Kamau"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className="field"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="mb-phone" className="label-sm">Phone *</label>
                <input
                  id="mb-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+254 7XX XXX XXX"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  className="field"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="mb-email" className="label-sm">Email (optional)</label>
                <input
                  id="mb-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="mb-guests" className="label-sm">Estimated guests *</label>
                <input
                  id="mb-guests"
                  type="number"
                  min={1}
                  max={10000}
                  inputMode="numeric"
                  placeholder="e.g. 150"
                  value={form.guests}
                  onChange={(e) => set('guests', e.target.value)}
                  className="field"
                  aria-invalid={!!errors.guests}
                />
                {errors.guests && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.guests}</p>}
              </div>
              <div>
                <label htmlFor="mb-date" className="label-sm">Event date *</label>
                <input
                  id="mb-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                  className="field"
                  aria-invalid={!!errors.date}
                />
                {errors.date && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="mb-type" className="label-sm">Event type</label>
                <select
                  id="mb-type"
                  value={form.eventType}
                  onChange={(e) => set('eventType', e.target.value)}
                  className="field"
                >
                  <option value="">Select…</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="mb-loc" className="label-sm">Event location *</label>
                <input
                  id="mb-loc"
                  type="text"
                  placeholder="e.g. Karen, Nairobi"
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                  className="field"
                  aria-invalid={!!errors.location}
                />
                {errors.location && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.location}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="mb-notes" className="label-sm">Additional requirements</label>
                <textarea
                  id="mb-notes"
                  rows={3}
                  placeholder="Dietary needs, halal requests, service style, timings…"
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  className="field resize-y"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button type="button" onClick={submit} className="btn-wa w-full">
                <Send className="h-4 w-4" aria-hidden="true" /> Send Inquiry on WhatsApp
              </button>
              {sent && (
                <p className="rounded-none border border-wa/40 bg-wa/10 px-4 py-3 text-xs leading-relaxed text-charcoal/80" role="status">
                  <WhatsAppIcon className="mr-1.5 inline h-3.5 w-3.5 text-wa" aria-hidden="true" />
                  WhatsApp should now be open with your menu pre-filled. If it didn&apos;t open, allow
                  pop-ups and press the button again — nothing is sent until you press send in WhatsApp.
                </p>
              )}
              <p className="text-center text-[0.66rem] uppercase tracking-[0.12em] text-charcoal/45">
                Pricing is confirmed per quotation based on menu selection, guest count, service
                style, and venue logistics
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}