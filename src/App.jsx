
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar />

      <main>
        <section
          id="home"
          className="min-h-[80vh] flex items-center justify-center bg-[#00092C] text-white"
        >
          <div className="text-center px-6">
            <p className="text-[#F8DE22] text-lg font-semibold mb-4">
              ආයුබෝවන්!
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
              Discover the Beauty of
              <span className="block text-[#F8DE22] mt-3">
                Sri Lanka
              </span>
            </h1>

            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              Explore breathtaking destinations, rich heritage,
              beautiful beaches and unforgettable adventures.
            </p>

            <a
              href="#destinations"
              className="inline-block bg-[#F94C10] hover:bg-[#C70039] text-white px-8 py-4 rounded-full font-bold transition-colors"
            >
              Explore Destinations
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
