import { useState } from 'react'
import { Send } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppIcon from './WhatsAppIcon'
import { BUSINESS, SERVICE_AREAS, waLink } from '../config/businessConfig'
import { EVENT_TYPES } from '../config/businessConfig'

interface QuoteState {
  name: string
  phone: string
  email: string
  eventType: string
  date: string
  guests: string
  message: string
}

const EMPTY: QuoteState = { name: '', phone: '', email: '', eventType: '', date: '', guests: '', message: '' }

/**
 * Inline quotation request form (spec §5 + §6).
 * No backend: WhatsApp is the submission channel — validation runs on
 * the frontend, then a pre-filled wa.me link opens. The success state
 * says "opens WhatsApp" rather than pretending the quote was emailed.
 */
export default function QuoteForm() {
  const [form, setForm] = useState<QuoteState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteState, string>>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof QuoteState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
    setSent(false)
  }

  const validate = (): boolean => {
    const e: typeof errors = {}
    if (!form.name.trim()) e.name = 'Please tell us your name.'
    if (!form.phone.trim() && !form.email.trim()) e.phone = 'Add a phone number or email so we can reply.'
    else if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 9) e.phone = 'That phone number looks short.'
    if (!form.date) e.date = 'Choose an event date (even a rough one).'
    if (!form.guests) e.guests = 'How many guests are you expecting?'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const buildMessage = () => {
    const lines = ['Hello Patranacy Dishes! 👋', '', 'Quote request:', '']
    if (form.name.trim()) lines.push(`• Name: ${form.name.trim()}`)
    if (form.guests) lines.push(`• Guests: ~${form.guests}`)
    if (form.eventType) lines.push(`• Event type: ${form.eventType}`)
    if (form.date) lines.push(`• Date: ${form.date}`)
    if (form.phone.trim()) lines.push(`• Phone: ${form.phone.trim()}`)
    if (form.email.trim()) lines.push(`• Email: ${form.email.trim()}`)
    if (form.message.trim()) lines.push(`• Notes: ${form.message.trim()}`)
    return lines.join('\n')
  }

  const submit = () => {
    if (!validate()) return
    window.open(waLink(buildMessage()), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <section id="contact" className="border-t border-charcoal/10 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
          {/* ── Left: find us & service zones + contact details ── */}
          <div>
            <SectionHeading
              eyebrow="Find us & service zones"
              title="Let's plan your"
              titleItalic="event"
            />
            <Reveal delay={0.05}>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
                Based in {BUSINESS.address} and catering across Nairobi and beyond. Send the
                form, or message us directly on WhatsApp — whichever is easier.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Service areas">
                {SERVICE_AREAS.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-charcoal/15 bg-cream px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-charcoal/70"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-charcoal/12 bg-charcoal/12 sm:grid-cols-2">
                {[
                  { t: 'Business location', v: BUSINESS.address },
                  { t: 'Operating hours', v: BUSINESS.hours },
                  { t: 'Telephone', v: BUSINESS.phoneDisplay },
                  { t: 'WhatsApp', v: BUSINESS.whatsappDisplay },
                  { t: 'Email', v: BUSINESS.email },
                  { t: 'TikTok', v: BUSINESS.tiktokHandle },
                ].map((row) => (
                  <div key={row.t} className="bg-cream p-4">
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{row.t}</dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.62rem] uppercase tracking-[0.14em] text-gold-deep/70">
                Contact details are placeholders — client to confirm
              </p>
            </Reveal>
          </div>

          {/* ── Right: quotation form ───────────────────────────── */}
          <Reveal delay={0.1}>
            <form
              className="border border-charcoal/12 bg-cream p-6 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault()
                submit()
              }}
              noValidate
            >
              <h3 className="font-display text-2xl font-semibold text-charcoal">Request a quotation</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/60">
                Fill this in and we&apos;ll continue the conversation on WhatsApp — the form
                composes the message for you. (No backend yet; WhatsApp is the submission
                channel.)
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="q-name" className="label-sm">Your name *</label>
                  <input id="q-name" type="text" autoComplete="name" placeholder="e.g. Wanjiku Kamau"
                    value={form.name} onChange={(e) => set('name', e.target.value)} className="field" aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="q-phone" className="label-sm">Phone *</label>
                  <input id="q-phone" type="tel" autoComplete="tel" placeholder="+254 7XX XXX XXX"
                    value={form.phone} onChange={(e) => set('phone', e.target.value)} className="field" aria-invalid={!!errors.phone} />
                  {errors.phone && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="q-email" className="label-sm">Email</label>
                  <input id="q-email" type="email" autoComplete="email" placeholder="you@example.com"
                    value={form.email} onChange={(e) => set('email', e.target.value)} className="field" />
                </div>
                <div>
                  <label htmlFor="q-type" className="label-sm">Event type</label>
                  <select id="q-type" value={form.eventType} onChange={(e) => set('eventType', e.target.value)} className="field">
                    <option value="">Select…</option>
                    {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="q-date" className="label-sm">Event date *</label>
                  <input id="q-date" type="date" value={form.date} onChange={(e) => set('date', e.target.value)}
                    className="field" aria-invalid={!!errors.date} />
                  {errors.date && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.date}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="q-guests" className="label-sm">Estimated guests *</label>
                  <input id="q-guests" type="number" min={1} max={10000} inputMode="numeric" placeholder="e.g. 250"
                    value={form.guests} onChange={(e) => set('guests', e.target.value)} className="field" aria-invalid={!!errors.guests} />
                  {errors.guests && <p className="mt-1 text-[0.7rem] font-medium text-red-700">{errors.guests}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="q-msg" className="label-sm">Anything else?</label>
                  <textarea id="q-msg" rows={3} placeholder="Venue, dietary needs, service style, budget range…"
                    value={form.message} onChange={(e) => set('message', e.target.value)} className="field resize-y" />
                </div>
              </div>

              <button type="submit" className="btn-wa mt-6 w-full">
                <WhatsAppIcon className="h-4 w-4" /> Send Quote Request on WhatsApp
              </button>
              {sent && (
                <p className="mt-4 border border-wa/40 bg-wa/10 px-4 py-3 text-xs leading-relaxed text-charcoal/80" role="status">
                  Opening WhatsApp with your request pre-filled. If nothing happened, allow
                  pop-ups or use the floating WhatsApp button — the message is only sent when
                  you press send there.
                </p>
              )}
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[0.66rem] uppercase tracking-[0.12em] text-charcoal/45">
                <Send className="h-3 w-3" aria-hidden="true" /> Typical reply within one working day
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}