
import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchSection from './components/SearchSection'
import DestinationSection from './components/DestinationSection'
import CategorySection from './components/CategorySection'
import MapSection from './components/MapSection'
import InteractiveMap from './components/InteractiveMap'
import AboutSection from './components/AboutSection'
import WhyChooseUs from './components/WhyChooseUs'
import ExperienceSection from './components/ExperienceSection'
import DistrictSection from './components/DistrictSection'

import DestinationDetails from './pages/DestinationDetails'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function HomePage() {
  return (
    <>
      <Hero />
      <SearchSection />
      <DestinationSection />
      <CategorySection />
      <MapSection />
      <InteractiveMap />
      <AboutSection />
      <WhyChooseUs />
      <ExperienceSection />
      <DistrictSection />
      <ContactSection />
      <Footer />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#FFFEFA]">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/destinations/:id"
            element={<DestinationDetails />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
