import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { BUSINESS, enquiryLink } from '../config/businessConfig'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#svc-corporate', label: 'Corporate & Tenders' },
  { href: '#menu', label: 'Build Your Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'border-b border-charcoal/10 bg-cream/95 backdrop-blur' : 'bg-cream/80 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
        {/* Wordmark */}
        <a href="#home" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-bold tracking-tight text-charcoal">
            {BUSINESS.name}
          </span>
          <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold-deep sm:inline">
            Nairobi
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-flex min-h-11 items-center whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-charcoal/75 transition hover:text-gold-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={enquiryLink('general')} target="_blank" rel="noopener noreferrer" className="btn-wa hidden sm:inline-flex">
            WhatsApp Us <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div id="mobile-menu" className="border-t border-charcoal/10 bg-cream lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block border-b border-charcoal/8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-charcoal/85"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a href={enquiryLink('general')} target="_blank" rel="noopener noreferrer" className="btn-wa w-full" onClick={() => setOpen(false)}>
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}