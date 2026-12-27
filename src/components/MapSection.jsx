
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Compass, ArrowUpRight, Sparkles } from 'lucide-react'

const places = [
  {
    id: 1,
    name: 'Sigiriya',
    district: 'Matale District',
    category: 'Heritage',
    description: 'Discover the legendary Lion Rock, an ancient fortress rising above the Sri Lankan landscape.',
    x: '55%',
    y: '25%',
    number: '01',
  },
  {
    id: 2,
    name: 'Ella',
    district: 'Badulla District',
    category: 'Mountains',
    description: 'Explore beautiful tea plantations, misty mountains and breathtaking railway journeys.',
    x: '68%',
    y: '68%',
    number: '02',
  },
  {
    id: 3,
    name: 'Mirissa',
    district: 'Matara District',
    category: 'Beaches',
    description: 'Relax beside golden beaches and enjoy the peaceful beauty of Sri Lanka’s southern coast.',
    x: '42%',
    y: '91%',
    number: '03',
  },
  {
    id: 4,
    name: 'Galle Fort',
    district: 'Galle District',
    category: 'History',
    description: 'Walk through charming colonial streets, historic buildings and beautiful coastal views.',
    x: '25%',
    y: '82%',
    number: '04',
  },
  {
    id: 5,
    name: 'Yala National Park',
    district: 'Hambantota District',
    category: 'Wildlife',
    description: 'Experience Sri Lanka’s incredible wildlife and natural landscapes.',
    x: '78%',
    y: '79%',
    number: '05',
  },
  {
    id: 6,
    name: 'Diyaluma Falls',
    district: 'Badulla District',
    category: 'Waterfalls',
    description: 'Discover one of Sri Lanka’s most spectacular waterfalls surrounded by lush greenery.',
    x: '63%',
    y: '76%',
    number: '06',
  },
]

function MapSection() {
  const [selectedPlace, setSelectedPlace] = useState(places[0])

  return (
    <section
      id="explore"
      className="relative overflow-hidden bg-[#F3F0E8] px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#173F35]/10 px-4 py-2 text-sm font-semibold text-[#173F35]"
          >
            <Compass size={16} />
            Explore the island
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl font-semibold leading-tight text-[#173F35] md:text-5xl lg:text-6xl"
          >
            Your journey begins
            <span className="block italic text-[#AD713A]">
              on the map.
            </span>
          </motion.h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#66645D] md:text-base">
            From golden beaches to ancient kingdoms, discover the places
            that make Sri Lanka unforgettable.
          </p>
        </div>

        {/* Map and Destination Details */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Illustrated Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-[620px] rounded-[2rem] bg-[#E5E0D2] p-5 shadow-sm md:p-8"
          >
            <div className="absolute left-7 top-7 z-10 flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-[#173F35] shadow-sm backdrop-blur">
              <Sparkles size={14} />
              The Pearl of the Indian Ocean
            </div>

            <div className="relative mx-auto aspect-[0.88] w-full max-w-[470px]">

              {/* Decorative background */}
              <div className="absolute inset-0 rounded-full bg-[#D5E1D0]/50 blur-3xl" />

              {/* Sri Lanka illustration */}
              <svg
                viewBox="0 0 400 480"
                className="absolute inset-0 h-full w-full drop-shadow-xl"
                role="img"
                aria-label="Illustrated map of Sri Lanka"
              >
                <defs>
                  <linearGradient id="islandGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A9C99C" />
                    <stop offset="100%" stopColor="#6E9D76" />
                  </linearGradient>
                </defs>

                <path
                  d="M177 18
                    C196 22 210 37 218 57
                    C229 79 229 103 247 123
                    C263 142 280 155 283 179
                    C290 205 274 228 271 250
                    C268 274 279 296 268 320
                    C258 343 245 365 236 390
                    C226 416 217 445 197 462
                    C179 478 164 460 154 439
                    C141 413 133 389 118 366
                    C105 345 86 330 78 305
                    C69 281 82 257 78 232
                    C73 208 57 188 65 163
                    C72 139 97 125 111 106
                    C127 86 133 60 149 41
                    C157 29 165 20 177 18Z"
                  fill="url(#islandGradient)"
                  stroke="#557E5D"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Decorative terrain details */}
                <path
                  d="M116 170 Q175 120 235 166 M100 245 Q175 200 253 245 M112 310 Q175 275 244 318 M145 370 Q190 345 226 365"
                  fill="none"
                  stroke="#DDE8C9"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                <path
                  d="M155 115 Q180 85 211 120 M135 220 Q180 190 225 215 M145 285 Q185 255 225 280"
                  fill="none"
                  stroke="#477D5A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />

                {/* Small decorative forest trees */}
                {[ [110,190], [235,190], [120,285], [230,335], [165,390] ].map(([x,y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <path d="M0 8 L-9 23 H9 Z" fill="#35694B" />
                    <path d="M0 0 L-7 13 H7 Z" fill="#477E56" />
                  </g>
                ))}
              </svg>

              {/* Clickable destination markers */}
              {places.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  style={{ left: place.x, top: place.y }}
                  className={`absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white shadow-lg transition-all duration-300 hover:scale-125 ${
                    selectedPlace.id === place.id
                      ? 'scale-125 bg-[#C58B52] text-white'
                      : 'bg-[#173F35] text-white'
                  }`}
                  aria-label={`Explore ${place.name}`}
                  title={place.name}
                >
                  <MapPin size={18} fill="currentColor" />
                </button>
              ))}

              {/* Map compass */}
              <div className="absolute bottom-2 right-1 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#173F35] shadow-sm">
                <Compass size={25} />
              </div>
            </div>

            <p className="mt-2 text-center text-xs text-[#77736A]">
              Select a destination marker to explore.
            </p>
          </motion.div>

          {/* Destination Information */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AD713A]">
                Discover somewhere new
              </p>
              <h3 className="font-heading text-3xl font-semibold text-[#173F35] md:text-4xl">
                Explore our destinations
              </h3>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPlace.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="mb-7 rounded-3xl border border-[#173F35]/10 bg-white p-7 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="rounded-full bg-[#F3F0E8] px-4 py-2 text-xs font-semibold text-[#173F35]">
                    {selectedPlace.category}
                  </span>
                  <span className="font-heading text-3xl text-[#D8CDBA]">
                    {selectedPlace.number}
                  </span>
                </div>

                <h4 className="font-heading text-3xl font-semibold text-[#173F35]">
                  {selectedPlace.name}
                </h4>

                <div className="mt-3 flex items-center gap-2 text-sm text-[#888278]">
                  <MapPin size={15} className="text-[#AD713A]" />
                  {selectedPlace.district}
                </div>

                <p className="mt-5 text-sm leading-7 text-[#68665F]">
                  {selectedPlace.description}
                </p>

                <button
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#173F35] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#245849]"
                  onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Discover destinations
                  <ArrowUpRight size={17} />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Destination selector */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {places.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className={`rounded-xl border px-3 py-3 text-left text-sm font-medium transition-all ${
                    selectedPlace.id === place.id
                      ? 'border-[#173F35] bg-[#173F35] text-white shadow-md'
                      : 'border-[#173F35]/10 bg-white text-[#55564F] hover:border-[#AD713A] hover:text-[#173F35]'
                  }`}
                >
                  <span className="mr-2 text-xs opacity-60">{place.number}</span>
                  {place.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MapSection
