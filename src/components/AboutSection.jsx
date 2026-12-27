
import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Heart, Mountain } from 'lucide-react'

function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#173F35] px-5 py-24 text-white md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[550px]"
          >
            <div className="relative h-[480px] overflow-hidden rounded-[2rem] md:h-[580px]">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85"
                alt="Beautiful green mountain landscape in Sri Lanka"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102D26]/70 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#F1D5A8]">
                  A little island, a thousand stories
                </p>
                <h3 className="font-heading text-3xl font-semibold leading-snug md:text-4xl">
                  Every journey has a story.
                </h3>
              </div>
            </div>

            {/* Floating decorative card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -bottom-7 -right-3 rounded-2xl bg-[#F1D5A8] p-5 text-[#173F35] shadow-xl md:-right-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#173F35] text-[#F1D5A8]">
                  <Heart size={21} />
                </div>
                <div>
                  <p className="font-heading text-xl font-bold">
                    Sri Lanka
                  </p>
                  <p className="text-xs font-medium">
                    An island worth discovering
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="pt-5 lg:pt-0"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-[#F1D5A8]">
              <Compass size={16} />
              Get to know Helayaa
            </div>

            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              More than a
              <span className="block italic text-[#F1D5A8]">
                travel guide.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-white/75">
              ආයුබෝවන්! Welcome to Helayaa, your companion to discovering
              the beauty, culture and unforgettable experiences of Sri Lanka.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/65 md:text-base">
              From ancient kingdoms and peaceful mountain villages to
              golden beaches and incredible wildlife, Sri Lanka has
              countless stories waiting to be discovered.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/65 md:text-base">
              We created Helayaa to make exploring this beautiful island
              easier and more inspiring. Whether you are planning your
              first visit or rediscovering your own homeland, we help
              you find places, experiences and journeys worth remembering.
            </p>

            {/* Feature highlights */}
            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-white/15 pt-8">

              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#F1D5A8]">
                  <Compass size={21} />
                </div>
                <h4 className="font-semibold">
                  Explore Freely
                </h4>
                <p className="mt-2 text-xs leading-6 text-white/60">
                  Discover destinations and hidden gems across the island.
                </p>
              </div>

              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#F1D5A8]">
                  <Mountain size={21} />
                </div>
                <h4 className="font-semibold">
                  Experience More
                </h4>
                <p className="mt-2 text-xs leading-6 text-white/60">
                  Find adventures, culture and experiences worth remembering.
                </p>
              </div>

            </div>

            <a
              href="#destinations"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#F1D5A8] px-7 py-4 text-sm font-bold text-[#173F35] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Start Exploring
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        {/* Bottom Brand Message */}
        <div className="mt-24 border-t border-white/15 pt-10 text-center">
          <p className="font-heading text-2xl italic text-[#F1D5A8] md:text-3xl">
            "Discover the beauty. Experience the culture. Feel the island."
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/45">
            හෙළයා · Discover Sri Lanka
          </p>
        </div>

      </div>
    </section>
  )
}

export default AboutSection
