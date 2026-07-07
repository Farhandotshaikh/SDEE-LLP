import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import AboutSection from './components/AboutSection'
import ServicesOverview from './components/ServicesOverview'
import DetailSection from './components/DetailSection'
import ShowcaseGrid from './components/ShowcaseGrid'
import StatsCounter from './components/StatsCounter'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'
import {
  realEstateRows,
  automobileRows,
  documentationRows,
  alliedRows,
  properties,
  vehicles,
} from './data/content'

function App() {
  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      <Navbar />
      <Hero />
      <Marquee />
      <AboutSection />
      <ServicesOverview />
      

      <DetailSection
        id="real-estate"
        tag="01 — Real Estate"
        title="Property, construction & design — under one roof."
        desc="From the first site visit to the last coat of paint, our real estate desk covers buying, building and designing spaces that hold their value."
        rows={realEstateRows}
        cta="Talk to a property consultant"
      />

      <ShowcaseGrid
        eyebrow="Featured Listings"
        title="A short list of what's currently open."
        subtitle="A rotating selection of verified properties, updated as new listings clear due diligence."
        data={properties}
        priceLabel="Price"
      />

      <DetailSection
        id="automobile"
        tag="02 — Automobile"
        title="Buying or selling a car, without the guesswork."
        desc="Every vehicle that passes through us is inspected, valued and documented to the same standard — whether you're buying your first car or leasing a fleet."
        rows={automobileRows}
        reverse
        cta="Talk to an automobile specialist"
      />

      <ShowcaseGrid
        eyebrow="Certified Vehicles"
        title="Recently inspected & listed."
        subtitle="Each listing ships with a full inspection report and transparent valuation history."
        data={vehicles}
        priceLabel="Price"
      />

      <StatsCounter />

      <DetailSection
        id="documentation"
        tag="03 — Documentation"
        title="The paperwork, handled quietly and correctly."
        desc="Agreements, licenses, certificates and travel documents — processed by specialists who know exactly which office to call."
        rows={documentationRows}
        cta="Talk to our documentation team"
      />

      <DetailSection
        id="allied-support"
        tag="04 — Concierge"
        title="One phone call for everything else."
        desc="Business support, administrative work and personal errands — routed through a single dedicated coordinator."
        rows={alliedRows}
        reverse
        cta="Talk to our concierge desk"
      />

      {/* <Process /> */}
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  )
}

export default App
