
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const categories = [
  {
    name: 'Beaches',
    subtitle: 'Find your tropical escape',
    count: 'Coastal paradise',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',
    size: 'large',
  },
  {
    name: 'Mountains',
    subtitle: 'Escape into the highlands',
    count: 'Misty landscapes',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    name: 'Wildlife',
    subtitle: 'Discover nature untamed',
    count: 'Wild adventures',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    name: 'Heritage',
    subtitle: 'Walk through history',
    count: 'Ancient wonders',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    name: 'Waterfalls',
    subtitle: 'Chase breathtaking views',
    count: 'Natural beauty',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=85',
    size: 'small',
  },
  {
    name: 'Adventure',
    subtitle: 'Make every moment count',
    count: 'Thrilling experiences',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=85',
    size: 'large',
  },
]

function CategorySection() {
  return (
    <section
      id="explore"
      className="py-24 md:py-32 bg-[#F3F0E8]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">

          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[1px] bg-[#C58B52]" />
              <p className="text-[#A17A4B] text-xs font-bold tracking-[3px] uppercase">
                Find your kind of journey
              </p>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#173F35] leading-tight">
              Explore by
              <span className="block italic text-[#C58B52]">
                Experience.
              </span>
            </h2>
          </div>

          <p className="text-[#6F7770] text-base leading-8 max-w-md">
            What does your perfect getaway look like?
            Discover the island through experiences that
            inspire you.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {categories.map((category, index) => (
            <motion.a
              key={category.name}
              href={`/category/${category.name.toLowerCase()}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative block overflow-hidden rounded-[24px] bg-[#173F35] h-[300px] ${
                category.size === 'large'
                  ? 'lg:h-[390px]'
                  : 'lg:h-[390px]'
              }`}
            >

              {/* Background Image */}
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A25]/90 via-[#102A25]/20 to-transparent" />

              {/* Category Content */}
              <div className="absolute inset-0 p-7 flex flex-col justify-between">

                <div className="flex justify-end">
                  <span className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold border border-white/20">
                    {category.count}
                  </span>
                </div>

                <div>
                  <p className="text-[#F1D5A8] text-sm font-medium mb-3">
                    {category.subtitle}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-3xl md:text-4xl text-white font-semibold">
                      {category.name}
                    </h3>

                    <span className="w-11 h-11 rounded-full bg-white text-[#173F35] flex items-center justify-center group-hover:bg-[#C58B52] group-hover:text-white group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>
                </div>

              </div>
            </motion.a>
          ))}

        </div>

        {/* Bottom Message */}
        <div className="mt-10 text-center">
          <p className="text-[#858B84] text-sm">
            One island. Endless experiences. Your journey awaits.
          </p>
        </div>

      </div>
    </section>
  )
}

export default CategorySection
