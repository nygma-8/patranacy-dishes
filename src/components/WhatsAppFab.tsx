import WhatsAppIcon from './WhatsAppIcon'
import { enquiryLink } from '../config/businessConfig'

/** Floating WhatsApp quick-contact button (bottom-right, above content). */
export default function WhatsAppFab() {
  return (
    <a
      href={enquiryLink('general')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Patranacy Dishes on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg transition hover:scale-105 hover:bg-[#1fb457] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}