
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  ArrowLeft,
  Compass,
  ArrowUpRight,
} from 'lucide-react'
import destinations from '../data/destinations'

function DestinationDetails() {
  const { id } = useParams()

  const destination = destinations.find(
    (item) => String(item.id) === id
  )

  // Return to the homepage if the destination does not exist
  if (!destination) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen bg-[#FFFEFA]">

      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64716B] hover:text-[#AD713A] transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>
      </div>

      {/* Destination Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-[420px] md:h-[550px] rounded-3xl overflow-hidden"
        >
          <img
            src={destination.image}
            alt={destination.name}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-7 md:p-14">
            <span className="inline-block bg-[#C58B52] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5">
              {destination.category}
            </span>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white mb-4">
              {destination.name}
            </h1>

            <div className="flex items-center gap-2 text-white/90 text-sm">
              <MapPin size={18} />
              {destination.district} District, Sri Lanka
            </div>
          </div>
        </motion.div>
      </section>

      {/* Destination Information */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Description */}
          <div className="lg:col-span-2">
            <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[0.25em] mb-4">
              Discover Sri Lanka
            </p>

            <h2 className="font-heading text-3xl md:text-4xl text-[#173F35] mb-6">
              Discover the beauty of {destination.name}
            </h2>

            <p className="text-[#64716B] leading-8 text-base md:text-lg">
              {destination.description}
            </p>

            <div className="mt-10 border-t border-[#173F35]/10 pt-8">
              <h3 className="font-heading text-2xl text-[#173F35] mb-4">
                Experience Something Special
              </h3>

              <p className="text-[#64716B] leading-7">
                Every destination in Sri Lanka has its own character,
                natural beauty and cultural experiences. Explore
                {` ${destination.name}`} and discover what makes this
                part of the island special.
              </p>
            </div>
          </div>

          {/* Quick Information Card */}
          <aside>
            <div className="bg-[#F3F0E8] rounded-3xl p-7 sticky top-28">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                <Compass size={23} className="text-[#AD713A]" />
              </div>

              <h3 className="font-heading text-2xl text-[#173F35] mb-6">
                Destination Guide
              </h3>

              <div className="space-y-5">
                <div>
                  <p className="text-xs text-[#929991] uppercase tracking-wider mb-1">
                    Destination
                  </p>
                  <p className="font-semibold text-[#173F35]">
                    {destination.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929991] uppercase tracking-wider mb-1">
                    District
                  </p>
                  <p className="font-semibold text-[#173F35]">
                    {destination.district}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929991] uppercase tracking-wider mb-1">
                    Category
                  </p>
                  <p className="font-semibold text-[#173F35]">
                    {destination.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929991] uppercase tracking-wider mb-1">
                    Country
                  </p>
                  <p className="font-semibold text-[#173F35]">
                    Sri Lanka
                  </p>
                </div>
              </div>

              <Link
                to="/#destinations"
                className="mt-8 flex items-center justify-center gap-2 w-full bg-[#173F35] text-white py-4 rounded-full text-sm font-semibold hover:bg-[#24594B] transition-colors"
              >
                Explore More Places
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#173F35] py-16 px-5 text-center">
        <p className="text-[#E9C79B] text-xs uppercase tracking-[0.25em] font-bold mb-4">
          Your Sri Lankan Adventure Awaits
        </p>

        <h2 className="font-heading text-3xl md:text-4xl text-white mb-6">
          There's more to discover.
        </h2>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#C58B52] text-white px-7 py-4 rounded-full text-sm font-semibold hover:bg-[#AD713A] transition-colors"
        >
          Explore Helayaa
          <ArrowUpRight size={18} />
        </Link>
      </section>

    </div>
  )
}

export default DestinationDetails
