
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DestinationSection from './components/DestinationSection'
import CategorySection from './components/CategorySection'
import MapSection from './components/MapSection'
import InteractiveMap from './components/InteractiveMap'
import AboutSection from './components/AboutSection'
import WhyChooseUs from './components/WhyChooseUs'
import ExperienceSection from './components/ExperienceSection'
import DistrictSection from './components/DistrictSection'
import SearchSection from './components/SearchSection'

function App() {
  return (
    <div className="min-h-screen bg-[#FFFEFA]">
      <Navbar />

      <main>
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
      </main>
    </div>
  )
}

export default App
