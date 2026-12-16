import { Music2 } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { BUSINESS, SERVICE_AREAS, enquiryLink, phoneLink } from '../config/businessConfig'

/**
 * Multi-column footer (spec §10): branding, quick navigation, catering
 * services, service areas, contact details — closed by a final
 * WhatsApp CTA. (Corporate catering column removed per client, Dec 2026.)
 */
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-charcoal/10 bg-charcoal text-white/80">
      {/* Final WhatsApp CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <p className="font-display text-xl font-semibold text-white sm:text-2xl">
              Planning an event? Let&apos;s talk menus.
            </p>
            <p className="mt-1 text-xs text-white/55">
              Quotations, tastings and tender documents — one message away.
            </p>
          </div>
          <a href={enquiryLink('general')} target="_blank" rel="noopener noreferrer" className="btn-wa shrink-0">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:py-16">
        {/* Branding */}
        <div className="lg:col-span-1">
          <p className="font-display text-lg font-bold text-white">{BUSINESS.name}</p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/75">{BUSINESS.tagline} Professional catering across Nairobi and wider Kenya.</p>
          <div className="mt-4 flex gap-3">
            <a
              href={BUSINESS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BUSINESS.name} on TikTok`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-gold hover:text-gold-soft"
            >
              <Music2 className="h-4 w-4" />
            </a>
            {BUSINESS.instagramUrl && (
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BUSINESS.name} on Instagram`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-gold hover:text-gold-soft"
              >
                <span className="text-[0.6rem] font-bold uppercase">IG</span>
              </a>
            )}
            <a
              href={enquiryLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-wa hover:text-wa"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick navigation */}
        <nav aria-label="Footer">
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Quick navigation</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { href: '#home', label: 'Home' },
              { href: '#trust', label: 'Trust & proof' },
              { href: '#services', label: 'Services' },
              { href: '#gallery', label: 'Gallery' },
              { href: '#menu', label: 'Build Your Menu' },
              { href: '#pricing-guide', label: 'Sample Menus & Pricing Guide' },
              { href: '#contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-white/80 transition hover:text-gold-soft">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Catering services */}
        <nav aria-label="Catering services">
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Catering services</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li>Wedding catering</li>
            <li>Ruracio &amp; traditional</li>
            <li>Private milestones</li>
            <li>Corporate &amp; tenders</li>
          </ul>
        </nav>

        {/* Service areas */}
        <nav aria-label="Service areas">
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Service areas</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-white/75 lg:grid-cols-1 lg:gap-y-2">
            {SERVICE_AREAS.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li><a href={phoneLink()} className="inline-flex min-h-11 items-center text-white/80 underline decoration-white/30 underline-offset-2">{BUSINESS.phoneDisplay}</a></li>
            <li className="text-white/75">{BUSINESS.address}</li>
            <li className="text-white/75">Hours: {BUSINESS.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[0.66rem] uppercase tracking-[0.14em] text-white/40 sm:flex-row sm:px-6">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <p>{BUSINESS.tiktokHandle} · Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  )
}