
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DestinationSection from './components/DestinationSection'
import CategorySection from './components/CategorySection'
import MapSection from './components/MapSection'
import InteractiveMap from './components/InteractiveMap'

function App() {
  return (
    <div className="min-h-screen bg-[#FFFEFA]">
      <Navbar />

      <main>
        <Hero />
        <DestinationSection />
        <CategorySection />
        <MapSection />
        <InteractiveMap />
      </main>
    </div>
  )
}

export default App
