
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const experiences = [
  {
    id: 1,
    title: 'Coastal Escapes',
    subtitle: 'Where the ocean meets paradise',
    category: 'BEACHES',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85',
    size: 'large',
  },
  {
    id: 2,
    title: 'Mountain Adventures',
    subtitle: 'Chase the clouds and find your calm',
    category: 'MOUNTAINS',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    size: 'small',
  },
  {
    id: 3,
    title: 'Wildlife Encounters',
    subtitle: 'Meet the wild side of the island',
    category: 'WILDLIFE',
    image:
      'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85',
    size: 'small',
  },
  {
    id: 4,
    title: 'Ancient Wonders',
    subtitle: 'Step into centuries of history',
    category: 'HERITAGE',
    image:
      'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85',
    size: 'small',
  },
  {
    id: 5,
    title: 'Nature & Waterfalls',
    subtitle: 'Find beauty in every little detail',
    category: 'NATURE',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85',
    size: 'small',
  },
  {
    id: 6,
    title: 'Culture & Traditions',
    subtitle: 'Experience the heart of Sri Lanka',
    category: 'CULTURE',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    size: 'large',
  },
]

function ExperienceSection() {
  return (
    <section
      id="experiences"
      className="bg-[#F3F0E8] px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#173F35]">
              <span className="h-2 w-2 rounded-full bg-[#AD713A]" />
              Find your kind of adventure
            </div>

            <h2 className="font-heading text-4xl font-semibold leading-tight text-[#173F35] md:text-5xl lg:text-6xl">
              Experiences that
              <span className="block italic text-[#AD713A]">
                stay with you.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#77736A] md:text-base">
            Whether you seek peaceful escapes, thrilling adventures
            or cultural discoveries, there is something special
            waiting around every corner of Sri Lanka.
          </p>
        </div>

        {/* Experience Grid */}
        <div className="grid auto-rows-[280px] gap-5 sm:grid-cols-2 lg:auto-rows-[320px] lg:grid-cols-3">

          {experiences.map((experience, index) => (
            <motion.a
              key={experience.id}
              href={`/category/${experience.category.toLowerCase()}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-[1.75rem] ${
                experience.size === 'large'
                  ? 'lg:col-span-2'
                  : 'lg:col-span-1'
              }`}
            >
              {/* Background Image */}
              <img
                src={experience.image}
                alt={experience.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102D26]/90 via-[#102D26]/15 to-transparent transition-opacity duration-500 group-hover:from-[#102D26]/95" />

              {/* Category Badge */}
              <div className="absolute left-6 top-6">
                <span className="rounded-full border border-white/40 bg-white/15 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
                  {experience.category}
                </span>
              </div>

              {/* Arrow */}
              <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#F1D5A8] group-hover:text-[#173F35]">
                <ArrowUpRight size={20} />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
                <motion.div
                  initial={{ y: 10, opacity: 0.8 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-heading text-2xl font-semibold text-white md:text-3xl">
                    {experience.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/75">
                    {experience.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F1D5A8] transition-all duration-300 group-hover:gap-4">
                    Discover experience
                    <ArrowUpRight size={15} />
                  </div>
                </motion.div>
              </div>
            </motion.a>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="font-heading text-xl italic text-[#173F35] md:text-2xl">
            One island. Endless ways to explore.
          </p>
        </div>

      </div>
    </section>
  )
}

export default ExperienceSection
