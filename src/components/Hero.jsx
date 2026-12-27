
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Pause, Play } from 'lucide-react'

const slides = [
  {
    name: 'Tropical Paradise',
    location: 'Mirissa, Southern Sri Lanka',
    image:
      'https://images.unsplash.com/photo-1778587144449-82a08658f2b9?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  },
  {
    name: 'Ancient Wonders',
    location: 'Sigiriya, Central Sri Lanka',
    image:
      'https://untoldlanka.com/images/sl-sigiriya-1.jpg',
  },
  {
    name: 'Into the Highlands',
    location: 'Ella, Hill Country',
    image:
      'https://cdn.shopify.com/s/files/1/0023/4274/8217/files/ella-sri-lanka-4_1024x1024.jpg?v=1647886447',
  },
  {
    name: 'A Land of Traditions',
    location: 'Kandyan Cultural Heritage',
    image:
      'https://assets.roar.media/Life/2017/09/Featured-Image-e1505121383658.jpg?w=1200',
  },
]

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [isPaused])

  const changeSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section
      id="home"
      className="relative min-h-[680px] h-[calc(100vh-82px)] max-h-[900px] overflow-hidden bg-[#173F35]"
    >
      {/* Background Slideshow */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${slides[currentSlide].image}")`,
          }}
        />
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#102A25]/85 via-[#102A25]/55 to-[#102A25]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#102A25]/60 via-transparent to-black/15" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto h-full px-6 md:px-10 flex items-center">
        <motion.div
          key={`content-${currentSlide}`}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl text-white pb-16 md:pb-10"
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="w-10 h-[1px] bg-[#E9C58B]" />
            <p className="text-[#F1D5A8] text-sm md:text-base font-semibold tracking-[3px] uppercase">
              Welcome to Sri Lanka
            </p>
          </div>

          <p className="text-[#F1D5A8] text-lg md:text-xl mb-4 font-medium">
            ආයුබෝවන්!
          </p>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[86px] leading-[1.08] font-semibold tracking-tight">
            Discover the
            <span className="block text-[#F1D5A8] italic mt-2">
              Beauty of
            </span>
            <span className="block mt-2">Sri Lanka.</span>
          </h1>

          <p className="text-white/85 text-base md:text-lg leading-8 max-w-xl mt-7 mb-9">
            From golden beaches and misty mountains to ancient
            wonders and vibrant traditions, discover the island
            that has something extraordinary waiting for you.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#destinations"
              className="group inline-flex items-center gap-3 bg-[#C58B52] hover:bg-[#AD713A] text-white px-7 py-4 rounded-full font-bold text-sm transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              Explore Destinations
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="#about"
              className="inline-flex items-center px-7 py-4 rounded-full border border-white/50 text-white font-semibold text-sm hover:bg-white/15 transition-all duration-300"
            >
              Discover Helayaa
            </a>
          </div>
        </motion.div>
      </div>

      
{/* Slideshow Controls */}
<div className="absolute bottom-7 left-0 right-0 z-20">
  <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex justify-end">
    <div className="flex items-center gap-3">

      {/* Slide Indicators */}
      <div className="flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.name}
            onClick={() => changeSlide(index)}
            aria-label={`Show slide ${index + 1}: ${slide.name}`}
            aria-pressed={currentSlide === index}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? 'w-10 bg-[#E9C58B]'
                : 'w-5 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Pause / Play */}
      <button
        onClick={() => setIsPaused(!isPaused)}
        aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
        aria-pressed={isPaused}
        className="w-10 h-10 rounded-full border border-white/50 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        {isPaused ? <Play size={16} /> : <Pause size={16} />}
      </button>

    </div>
  </div>
</div>

    </section>
  )
}

export default Hero
