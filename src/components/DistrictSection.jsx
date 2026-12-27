
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ArrowUpRight, ChevronDown } from 'lucide-react'
import provinces from '../data/districts'

function DistrictSection() {
  const [selectedProvince, setSelectedProvince] = useState('All Provinces')
  const [showAll, setShowAll] = useState(false)

  const allDistricts = provinces.flatMap((province) =>
    province.districts.map((district) => ({
      ...district,
      province: province.name,
    }))
  )

  const filteredDistricts =
    selectedProvince === 'All Provinces'
      ? allDistricts
      : allDistricts.filter(
          (district) => district.province === selectedProvince
        )

  const visibleDistricts = showAll
    ? filteredDistricts
    : filteredDistricts.slice(0, 12)

  return (
    <section className="bg-[#F3F0E8] py-24 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="text-[#AD713A] uppercase tracking-[0.25em] text-xs font-bold mb-4">
              Explore Every Corner
            </p>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#173F35] leading-tight">
              Discover Sri Lanka,
              <br />
              <span className="italic text-[#AD713A]">
                District by District.
              </span>
            </h2>

            <p className="text-[#64716B] text-sm md:text-base mt-5 max-w-xl leading-7">
              From beautiful coastlines to misty mountains and historic
              cities, discover the unique charm of all 25 districts.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 w-fit">
            <MapPin size={22} className="text-[#AD713A]" />
            <div>
              <p className="text-2xl font-heading text-[#173F35]">25</p>
              <p className="text-xs text-[#7B827C]">Districts to explore</p>
            </div>
          </div>
        </div>

        {/* Province Filter */}
        <div className="mb-9">
          <p className="text-xs font-bold uppercase tracking-widest text-[#64716B] mb-4">
            Browse by Province
          </p>

          <div className="flex flex-wrap gap-2">
            {['All Provinces', ...provinces.map((province) => province.name)].map(
              (province) => (
                <button
                  key={province}
                  onClick={() => {
                    setSelectedProvince(province)
                    setShowAll(false)
                  }}
                  className={`px-5 py-3 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${
                    selectedProvince === province
                      ? 'bg-[#173F35] text-white shadow-lg'
                      : 'bg-white text-[#52635A] hover:bg-[#E5D8C5]'
                  }`}
                >
                  {province}
                </button>
              )
            )}
          </div>
        </div>

        {/* District Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleDistricts.map((district, index) => (
              <motion.div
                key={district.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: index * 0.015 }}
                className="group bg-white rounded-2xl p-4 md:p-6 border border-[#173F35]/5 hover:border-[#C58B52]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <div className="w-10 h-10 rounded-full bg-[#F3F0E8] flex items-center justify-center group-hover:bg-[#173F35] transition-colors duration-300">
                    <MapPin
                      size={18}
                      className="text-[#AD713A] group-hover:text-white transition-colors"
                    />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-[#B7BDB6] group-hover:text-[#AD713A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <h3 className="font-heading text-lg md:text-xl text-[#173F35] mb-2">
                  {district.name}
                </h3>

                <p className="text-[10px] md:text-xs text-[#8A918A] uppercase tracking-wider">
                  {district.province}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show More */}
        {filteredDistricts.length > 12 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-3 px-7 py-4 rounded-full bg-[#173F35] text-white text-sm font-semibold hover:bg-[#24594B] transition-colors"
            >
              {showAll ? 'Show Less' : 'Explore All Districts'}
              <ChevronDown
                size={17}
                className={`transition-transform ${showAll ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default DistrictSection
