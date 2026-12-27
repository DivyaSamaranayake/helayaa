
import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MoveUpRight,
} from 'lucide-react'
import destinations from '../data/destinations'

function DestinationSection() {
  const scrollRef = useRef(null)

  const scrollDestinations = (direction) => {
    if (!scrollRef.current) return

    scrollRef.current.scrollBy({
      left: direction === 'right' ? 380 : -380,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="destinations"
      className="py-24 md:py-32 bg-[#FFFEFA] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Section Heading */}
        <div className="px-6 md:px-10 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-[1px] bg-[#C58B52]" />
                <p className="text-[#A17A4B] text-xs font-bold tracking-[3px] uppercase">
                  Your journey begins here
                </p>
              </div>

              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#173F35] leading-tight">
                Explore the
                <span className="block italic text-[#C58B52]">
                  Extraordinary.
                </span>
              </h2>

              <p className="text-[#6F7770] text-base md:text-lg leading-8 mt-5 max-w-xl">
                From breathtaking coastlines to ancient wonders,
                discover the places that make Sri Lanka unforgettable.
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollDestinations('left')}
                aria-label="Scroll destinations left"
                className="w-12 h-12 rounded-full border border-[#173F35]/20 flex items-center justify-center text-[#173F35] hover:bg-[#173F35] hover:text-white transition-all duration-300"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                onClick={() => scrollDestinations('right')}
                aria-label="Scroll destinations right"
                className="w-12 h-12 rounded-full bg-[#173F35] text-white flex items-center justify-center hover:bg-[#C58B52] transition-all duration-300"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Destination Cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-6 md:px-10 pb-8 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {destinations.map((destination, index) => (
            <motion.article
              key={destination.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group relative flex-none w-[280px] sm:w-[330px] md:w-[370px] h-[440px] rounded-[26px] overflow-hidden snap-start bg-[#173F35] shadow-lg"
            >
              {/* Destination Image */}
              <img
                src={destination.image}
                alt={destination.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A25] via-[#102A25]/25 to-transparent" />

              {/* Category Label */}
              <div className="absolute top-5 left-5">
                <span className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm text-[#173F35] text-xs font-bold">
                  {destination.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

                <div className="flex items-center gap-2 text-white/80 text-xs mb-3">
                  <MapPin size={14} className="text-[#E9C58B]" />
                  {destination.district}
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-semibold mb-3">
                  {destination.name}
                </h3>

                <p className="text-white/80 text-sm leading-6 mb-5 line-clamp-2">
                  {destination.description}
                </p>

                <a
                  href={`#destination-${destination.id}`}
                  className="inline-flex items-center gap-2 text-[#F1D5A8] text-sm font-bold group/link"
                >
                  Read More
                  <MoveUpRight
                    size={17}
                    className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="px-6 md:px-10 mt-5 flex items-center justify-between">
          <p className="text-sm text-[#858B84]">
            Discover more of Sri Lanka, one destination at a time.
          </p>

          <span className="hidden sm:block text-xs font-bold tracking-widest text-[#A17A4B]">
            01 — 06
          </span>
        </div>
      </div>
    </section>
  )
}

export default DestinationSection
