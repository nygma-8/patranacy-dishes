import { Music2 } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { BUSINESS, SERVICE_AREAS, waLink } from '../config/businessConfig'

/**
 * Multi-column footer (spec §10): branding, quick navigation, catering
 * services, service areas, corporate, menu builder, contact details,
 * socials, tender-profile download — closed by a final WhatsApp CTA.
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
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-wa shrink-0">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:py-16">
        {/* Branding */}
        <div className="lg:col-span-1">
          <p className="font-display text-lg font-bold text-white">{BUSINESS.name}</p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/55">{BUSINESS.tagline} Professional catering across Nairobi and wider Kenya.</p>
          <div className="mt-4 flex gap-3">
            <a
              href={BUSINESS.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BUSINESS.name} on TikTok`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:text-gold-soft"
            >
              <Music2 className="h-4 w-4" />
            </a>
            {BUSINESS.instagramUrl && (
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${BUSINESS.name} on Instagram`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:text-gold-soft"
              >
                <span className="text-[0.6rem] font-bold uppercase">IG</span>
              </a>
            )}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-wa hover:text-wa"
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
              { href: '#services', label: 'Services' },
              { href: '#why', label: 'Why choose us' },
              { href: '#gallery', label: 'Gallery' },
              { href: '#contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/65 transition hover:text-gold-soft">{l.label}</a>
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
            <li>Private celebrations</li>
            <li>Corporate &amp; conferences</li>
            <li>
              <a href="#menu" className="text-gold-soft transition hover:text-white">Build Your Menu →</a>
            </li>
          </ul>
        </nav>

        {/* Service areas */}
        <nav aria-label="Service areas">
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Service areas</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-white/60 lg:grid-cols-1 lg:gap-y-2">
            {SERVICE_AREAS.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </nav>

        {/* Corporate + contact */}
        <div>
          <h3 className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Corporate catering</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li>LPO &amp; tender documentation</li>
            <li>eTIMS-compliant invoicing</li>
            <li>
              <a href="/documents/patranacy-company-profile.pdf" className="text-gold-soft transition hover:text-white" title="Placeholder — client to supply the PDF">
                Download Tender Company Profile
              </a>
            </li>
          </ul>
          <h3 className="mt-7 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li>{BUSINESS.phoneDisplay}</li>
            <li>{BUSINESS.email}</li>
            <li className="text-white/45">{BUSINESS.address}</li>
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