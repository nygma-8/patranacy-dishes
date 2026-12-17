import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStandards from './components/TrustStandards'
import Gallery from './components/Gallery'
import TikTokShowcase from './components/TikTokShowcase'
import Services from './components/Services'
import CapabilityScale from './components/CapabilityScale'
import Testimonials from './components/Testimonials'
import MenuBuilder from './components/MenuBuilder'
import HowEventComesTogether from './components/HowEventComesTogether'
import MenuServiceGuide from './components/MenuServiceGuide'
import FounderSpotlight from './components/FounderSpotlight'
import ServiceAreas from './components/ServiceAreas'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import CommercialAnchor from './components/CommercialAnchor'

/**
 * Patranacy Dishes — single-page catering site.
 *
 * Conversion flow (client restructure, Dec 2026):
 *   1. hero → 2. trust & proof → 3. gallery (Recent Spreads) →
 *   4. services by occasion → 5. capability & scale → 6. testimonial →
 *   7. build your menu & quotation → 8. service areas & contact.
 * All business details live in src/config/businessConfig.ts.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FounderSpotlight />
        <Gallery />
        <TikTokShowcase />
        <Services />
        <CapabilityScale />
        <Testimonials />
        <MenuBuilder />
        <HowEventComesTogether />
        <CommercialAnchor />
        <MenuServiceGuide />
        <TrustStandards />
        <ServiceAreas />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
