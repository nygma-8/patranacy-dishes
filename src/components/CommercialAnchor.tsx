import Reveal from './Reveal'
import { waLink } from '../config/businessConfig'
import { pricingAnchor } from '../content/siteContent'

export default function CommercialAnchor() {
  const quoteMessage =
    "Hi Gladys, I'd like a tailored catering quote / sample menu for my upcoming event."

  return (
    <section
      id="pricing-guide"
      aria-label="Sample menu and quote"
      className="scroll-mt-24 border-y border-gold/20 bg-charcoal"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                Sample Menu &amp; Quote
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Know what to build before you ask for a price
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                {pricingAnchor.startingPriceText}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <a
                href={waLink(quoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa w-full sm:w-auto"
              >
                Request a tailored quote
              </a>
              <a
                href="#menu"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:border-gold-soft hover:text-gold-soft sm:w-auto"
              >
                Build Your Menu
              </a>
              {pricingAnchor.menuPdfUrl && (
                <a
                  href={pricingAnchor.menuPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-gold/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-soft transition hover:bg-gold/10 sm:w-auto"
                >
                  Download Sample Menu (PDF)
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
