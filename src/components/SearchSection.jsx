
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  MapPin,
  ArrowUpRight,
  X,
  Compass,
} from 'lucide-react'
import destinations from '../data/destinations'
import provinces from '../data/districts'

function SearchSection() {
  const [searchTerm, setSearchTerm] = useState('')

  const provinceNames = provinces.map((province) => province.name)

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) return []

    return destinations.filter((destination) => {
      const searchableText = [
        destination.name,
        destination.district,
        destination.category,
        destination.description,
        ...provinceNames.filter((province) => {
          const provinceDistricts = provinces.find(
            (item) => item.name === province
          )?.districts

          return provinceDistricts?.some(
            (district) =>
              district.name.toLowerCase() ===
              destination.district.toLowerCase()
          )
        }),
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(query)
    })
  }, [searchTerm, provinceNames])

  const clearSearch = () => setSearchTerm('')

  return (
    <section className="bg-[#FFFEFA] px-5 md:px-10 lg:px-16 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#F3F0E8] text-[#AD713A] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
            <Compass size={15} />
            Find Your Next Adventure
          </div>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#173F35] leading-tight">
            Where will your
            <br />
            <span className="italic text-[#AD713A]">
              journey take you?
            </span>
          </h2>

          <p className="text-[#64716B] mt-5 text-sm md:text-base leading-7 max-w-xl mx-auto">
            Search for destinations, districts and travel experiences
            across the beautiful island of Sri Lanka.
          </p>
        </motion.div>

        {/* Search Input */}
        <div className="relative max-w-3xl mx-auto mb-8">
          <div className="flex items-center bg-white border border-[#E8E3D8] rounded-2xl shadow-lg shadow-[#173F35]/5 px-5 py-2 focus-within:border-[#AD713A] focus-within:ring-4 focus-within:ring-[#AD713A]/10 transition-all">
            <Search size={23} className="text-[#AD713A] shrink-0" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search destinations, districts or experiences..."
              className="w-full bg-transparent outline-none px-4 py-4 text-sm md:text-base text-[#173F35] placeholder:text-[#A5AAA3]"
            />

            {searchTerm && (
              <button
                onClick={clearSearch}
                className="p-2 text-[#7B827C] hover:text-[#173F35]"
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}
          </div>
        </div>

        {/* Search Suggestions */}
        {!searchTerm && (
          <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
            <span className="text-xs text-[#929991] mr-1">
              Try searching:
            </span>

            {['Ella', 'Badulla', 'Beaches', 'Wildlife'].map((term) => (
              <button
                key={term}
                onClick={() => setSearchTerm(term)}
                className="px-4 py-2 bg-[#F3F0E8] rounded-full text-xs font-semibold text-[#52635A] hover:bg-[#E5D8C5] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Search Results */}
        <AnimatePresence mode="wait">
          {searchTerm.trim() && (
            <motion.div
              key={searchTerm}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm font-semibold text-[#173F35]">
                  Search results
                </p>

                <p className="text-xs text-[#929991]">
                  {searchResults.length}{' '}
                  {searchResults.length === 1 ? 'destination' : 'destinations'} found
                </p>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {searchResults.map((destination) => (
                    <motion.div
                      key={destination.id}
                      layout
                      className="group bg-white rounded-2xl overflow-hidden border border-[#173F35]/5 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                        <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-[#173F35] px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {destination.category}
                        </span>

                        <ArrowUpRight
                          size={21}
                          className="absolute bottom-4 right-4 text-white"
                        />
                      </div>

                      <div className="p-5">
                        <h3 className="font-heading text-xl text-[#173F35] mb-2">
                          {destination.name}
                        </h3>

                        <div className="flex items-center gap-2 text-xs text-[#8A918A]">
                          <MapPin size={14} className="text-[#AD713A]" />
                          {destination.district} District
                        </div>

                        <p className="text-sm text-[#64716B] leading-6 mt-3">
                          {destination.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F3F0E8] rounded-2xl py-14 px-6 text-center">
                  <Compass
                    size={35}
                    className="text-[#AD713A] mx-auto mb-4"
                  />

                  <h3 className="font-heading text-2xl text-[#173F35] mb-2">
                    No destinations found
                  </h3>

                  <p className="text-sm text-[#64716B]">
                    Try another destination, district or travel category.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}

export default SearchSection
