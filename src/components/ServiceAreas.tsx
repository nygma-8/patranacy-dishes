import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppIcon from './WhatsAppIcon'
import { BUSINESS, SERVICE_AREAS, waLink } from '../config/businessConfig'

/**
 * Service Areas & Contact (spec §8; client restructure Dec 2026).
 * The single home for the Nairobi coverage pills and the contact
 * detail grid — moved out of the retired quote form. Followed
 * directly by the footer's clean columns.
 */
export default function ServiceAreas() {
  return (
    <section id="contact" className="border-t border-charcoal/10 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Service areas & contact"
          title="Nairobi zones,"
          titleItalic="and how to reach us"
          intro={`Based in ${BUSINESS.address} and catering across Nairobi and beyond — send a message and expect a reply within one working day.`}
          align="center"
        />
        <Reveal className="mt-10">
          {/* Coverage pills */}
          <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Service areas">
            {SERVICE_AREAS.map((a) => (
              <li
                key={a}
                className="rounded-full border border-charcoal/15 bg-cream px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-charcoal/70"
              >
                {a}
              </li>
            ))}
          </ul>

          {/* Contact detail grid */}
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-px overflow-hidden border border-charcoal/12 bg-charcoal/12 sm:grid-cols-2">
            {[
              { t: 'Business location', v: BUSINESS.address, wide: false },
              { t: 'Operating hours', v: BUSINESS.hours, wide: false },
              { t: 'Telephone', v: BUSINESS.phoneDisplay, wide: false },
              { t: 'WhatsApp', v: BUSINESS.whatsappDisplay, wide: false },
              { t: 'TikTok', v: BUSINESS.tiktokHandle, wide: true },
            ].map((row) => (
              <div key={row.t} className={`bg-cream p-4${row.wide ? ' sm:col-span-2' : ''}`}>
                <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-charcoal/50">{row.t}</dt>
                <dd className="mt-1 text-sm font-medium text-charcoal">{row.v}</dd>
              </div>
            ))}
          </dl>

          {/* Single conversion CTA */}
          <div className="mt-8 text-center">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon className="h-4 w-4" /> Start on WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}