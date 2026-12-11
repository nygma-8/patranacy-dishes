import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import CorporateTenders from './components/CorporateTenders'
import MenuBuilder from './components/MenuBuilder'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import QuoteForm from './components/QuoteForm'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'

/**
 * Patranacy Dishes — single-page catering site.
 *
 * Section order mirrors the customer journey (guideline 1 §4):
 * hero → trust → why us → services → corporate/tenders → build your
 * menu → gallery + TikTok → testimonials → quote/contact.
 * All business details live in src/config/businessConfig.ts.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <WhyChooseUs />
        <Services />
        <CorporateTenders />
        <MenuBuilder />
        <Gallery />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
