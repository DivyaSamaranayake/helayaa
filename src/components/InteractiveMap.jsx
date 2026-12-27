
import { useEffect, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from 'react-leaflet'
import { motion } from 'framer-motion'
import { MapPin, Compass } from 'lucide-react'

const destinations = [
  {
    id: 1,
    name: 'Sigiriya Rock Fortress',
    category: 'Heritage',
    district: 'Matale',
    position: [7.957, 80.7603],
    description: 'Explore the iconic ancient rock fortress and its remarkable history.',
  },
  {
    id: 2,
    name: 'Ella',
    category: 'Mountains',
    district: 'Badulla',
    position: [6.8667, 81.0466],
    description: 'Discover misty mountains, tea plantations and beautiful landscapes.',
  },
  {
    id: 3,
    name: 'Mirissa Beach',
    category: 'Beaches',
    district: 'Matara',
    position: [5.9483, 80.4716],
    description: 'Enjoy golden sands, turquoise waters and the southern coastline.',
  },
  {
    id: 4,
    name: 'Galle Fort',
    category: 'History',
    district: 'Galle',
    position: [6.0269, 80.217],
    description: 'Walk through historic streets and discover the charm of the old fort.',
  },
  {
    id: 5,
    name: 'Yala National Park',
    category: 'Wildlife',
    district: 'Hambantota',
    position: [6.273, 81.381],
    description: 'Experience Sri Lanka’s wildlife and beautiful natural surroundings.',
  },
  {
    id: 6,
    name: 'Diyaluma Falls',
    category: 'Waterfalls',
    district: 'Badulla',
    position: [6.732, 81.031],
    description: 'Visit one of Sri Lanka’s spectacular waterfalls.',
  },
]

// Automatically move the map when a destination is selected
function MapController({ selectedDestination }) {
  const map = useMap()

  useEffect(() => {
    if (selectedDestination) {
      map.flyTo(selectedDestination.position, 10, {
        duration: 1.2,
      })
    }
  }, [selectedDestination, map])

  return null
}

function InteractiveMap() {
  const [selectedDestination, setSelectedDestination] = useState(null)

  return (
    <section
      id="interactive-map"
      className="bg-[#FFFEFA] px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#173F35]/10 px-4 py-2 text-sm font-semibold text-[#173F35]">
            <Compass size={16} />
            Find your way around
          </div>

          <h2 className="font-heading text-4xl font-semibold text-[#173F35] md:text-5xl">
            Explore Sri Lanka
            <span className="block italic text-[#AD713A]">
              your way.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#66645D] md:text-base">
            Get closer to the places you love. Explore the island,
            discover destinations and start planning your journey.
          </p>
        </motion.div>

        {/* Map information */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-[#173F35]">
              Discover places across the island
            </h3>
            <p className="mt-1 text-sm text-[#77736A]">
              Select a marker to discover a destination.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#F3F0E8] px-4 py-2 text-sm text-[#173F35]">
            <MapPin size={16} />
            {destinations.length} destinations
          </div>
        </div>

        {/* Interactive map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-0 h-[450px] overflow-hidden rounded-[2rem] border border-[#173F35]/10 shadow-lg md:h-[580px]"
        >
          <MapContainer
            center={[7.8731, 80.7718]}
            zoom={7}
            minZoom={6}
            maxZoom={13}
            scrollWheelZoom={false}
            className="h-full w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapController selectedDestination={selectedDestination} />

            {destinations.map((destination) => (
              <CircleMarker
                key={destination.id}
                center={destination.position}
                radius={
                  selectedDestination?.id === destination.id ? 11 : 8
                }
                pathOptions={{
                  color: '#FFFFFF',
                  weight: 3,
                  fillColor:
                    selectedDestination?.id === destination.id
                      ? '#C58B52'
                      : '#173F35',
                  fillOpacity: 1,
                }}
                eventHandlers={{
                  click: () => setSelectedDestination(destination),
                }}
              >
                <Popup>
                  <div className="min-w-[180px]">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#AD713A]">
                      {destination.category}
                    </p>
                    <h3 className="text-base font-bold text-[#173F35]">
                      {destination.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {destination.district} District
                    </p>
                    <p className="mt-2 text-sm leading-5 text-gray-600">
                      {destination.description}
                    </p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </motion.div>

        {/* Destination buttons */}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {destinations.map((destination) => (
            <button
              key={destination.id}
              onClick={() => setSelectedDestination(destination)}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition-all ${
                selectedDestination?.id === destination.id
                  ? 'border-[#173F35] bg-[#173F35] text-white'
                  : 'border-[#173F35]/15 bg-white text-[#173F35] hover:border-[#AD713A] hover:bg-[#F3F0E8]'
              }`}
            >
              {destination.name}
            </button>
          ))}
        </div>

        {/* Selected destination information */}
        {selectedDestination && (
          <div className="mt-5 rounded-2xl bg-[#F3F0E8] p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#AD713A]">
              Selected destination
            </p>

            <h4 className="mt-2 font-heading text-2xl font-semibold text-[#173F35]">
              {selectedDestination.name}
            </h4>

            <p className="mt-2 text-sm text-[#66645D]">
              {selectedDestination.description}
            </p>

            <button
              onClick={() => setSelectedDestination(null)}
              className="mt-3 text-xs font-semibold text-[#173F35] underline"
            >
              Clear selection
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default InteractiveMap
