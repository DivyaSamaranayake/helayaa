
import { motion } from 'framer-motion'
import {
  Compass,
  Heart,
  Map,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'

const features = [
  {
    number: '01',
    title: 'Handpicked Destinations',
    description:
      'Discover remarkable places across Sri Lanka, from iconic landmarks to peaceful escapes.',
    icon: Compass,
    color: '#E8D7B9',
  },
  {
    number: '02',
    title: 'Authentic Experiences',
    description:
      'Explore local culture, traditions, nature and experiences that make every journey special.',
    icon: Heart,
    color: '#F1D5A8',
  },
  {
    number: '03',
    title: 'Easy Travel Planning',
    description:
      'Find useful destination information and inspiration to make planning your trip easier.',
    icon: Map,
    color: '#D9E5D5',
  },
  {
    number: '04',
    title: 'Hidden Gems',
    description:
      'Go beyond the familiar and discover beautiful places waiting to be explored.',
    icon: Sparkles,
    color: '#EBD8D0',
  },
]

function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#FFFEFA] px-5 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F3F0E8] px-4 py-2 text-sm font-semibold text-[#173F35]"
          >
            <Sparkles size={15} />
            The Helayaa experience
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl font-semibold leading-tight text-[#173F35] md:text-5xl lg:text-6xl"
          >
            Your island adventure,
            <span className="block italic text-[#AD713A]">
              made more special.
            </span>
          </motion.h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77736A] md:text-base">
            Every great journey begins with a little inspiration.
            Here is how Helayaa helps you discover more of Sri Lanka.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-[#173F35]/10 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="mb-9 flex items-center justify-between">
                  <div
                    style={{ backgroundColor: feature.color }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-[#173F35] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                  >
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-3xl text-[#D9D2C5]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-semibold leading-snug text-[#173F35]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#77736A]">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-[#173F35]/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#AD713A]">
                    Explore Helayaa
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F0E8] text-[#173F35] transition-all duration-300 group-hover:bg-[#173F35] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#F3F0E8]/70 blur-2xl transition-all duration-500 group-hover:scale-150" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="font-heading text-xl italic text-[#173F35] md:text-2xl">
            Discover more. Travel deeper. Love Sri Lanka.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default WhyChooseUs
