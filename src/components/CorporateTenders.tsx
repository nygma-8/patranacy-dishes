import { Building2, FileCheck, FileText, Receipt, Users } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { CLIENT_CATEGORIES } from '../data/corporateClients'

/**
 * Corporate & Tenders (spec §4.02 + §8) — "Organizations & Venues We
 * Serve" with editable logo placeholders, plus the tender-readiness
 * strip (LPO, eTIMS, quotations, company profile download).
 * No client logos yet: each category renders as a bordered placeholder.
 */
const TENDER_FEATURES = [
  { icon: FileText, title: 'Clear quotations', body: 'Itemised quotes your finance team can approve without chasing.' },
  { icon: Receipt, title: 'LPO & eTIMS invoicing', body: 'Purchase-order friendly, with KRA eTIMS-compliant invoices.' },
  { icon: FileCheck, title: 'Tender documentation', body: 'Company profile, certificates and references prepared for procurement.' },
  { icon: Users, title: 'Large-guest logistics', body: 'Service teams and staged setups for 500–3,000+ guest events.' },
]

export default function CorporateTenders() {
  return (
    <section id="corporate" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: corporate imagery */}
        <Reveal className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/corporate-teabreak.jpg"
              alt="Corporate tea-break setup with pastries, fruit and fresh coffee"
              loading="lazy"
              className="aspect-[3/4] w-full border border-charcoal/10 object-cover"
            />
            <img
              src="/images/gallery-chafing.jpg"
              alt="Chafing-dish buffet service at a corporate event"
              loading="lazy"
              className="mt-8 aspect-[3/4] w-full border border-charcoal/10 object-cover"
            />
          </div>
          <p className="mt-3 text-[0.62rem] uppercase tracking-[0.16em] text-charcoal/45">
            Tea-break &amp; buffet service — placeholder imagery until client photography arrives
          </p>
        </Reveal>

        {/* Right: tender readiness */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Corporate & tenders"
            title="Documentation-ready"
            titleItalic="for procurement"
            intro="From boardroom lunches to 3,000-guest conferences: LPOs, eTIMS invoices, tender documents and on-time service — handled."
          />
          <ul className="mt-8 grid gap-px overflow-hidden border border-charcoal/12 bg-charcoal/12 sm:grid-cols-2">
            {TENDER_FEATURES.map((f) => (
              <li key={f.title} className="bg-cream p-5">
                <f.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold text-charcoal">{f.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/60">{f.body}</p>
              </li>
            ))}
          </ul>
          <a
            href="/documents/patranacy-company-profile.pdf"
            className="btn-outline mt-6"
            title="Placeholder — client to supply the PDF"
          >
            <FileText className="h-4 w-4" aria-hidden="true" /> Download Tender Company Profile
          </a>
        </div>
      </div>

      {/* Organizations & Venues We Serve */}
      <div className="mt-16 lg:mt-24">
        <SectionHeading
          eyebrow="Corporate & institutional clients"
          title="Organizations & Venues"
          titleItalic="we serve"
          align="center"
        />
        <Reveal className="mt-10">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CLIENT_CATEGORIES.map((c) => (
              <li
                key={c.id}
                className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border border-dashed border-charcoal/25 bg-white/50 p-4 text-center"
              >
                {c.logo ? (
                  <img src={c.logo} alt={c.label} className="max-h-12 object-contain" loading="lazy" />
                ) : (
                  <Building2 className="h-6 w-6 text-charcoal/25" aria-hidden="true" />
                )}
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-charcoal/55">
                  {c.label}
                </span>
                <span className="text-[0.55rem] uppercase tracking-[0.1em] text-gold-deep/60">
                  logo placeholder
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-[0.62rem] uppercase tracking-[0.14em] text-charcoal/40">
            Partner &amp; venue logos to be confirmed by the client
          </p>
        </Reveal>
      </div>
    </section>
  )
}