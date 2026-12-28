
import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  ArrowLeft,
  Compass,
  ArrowUpRight,
  Heart,
  Clock,
  Camera,
  CalendarDays,
  Lightbulb,
  CheckCircle2,
  Mountain,
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import destinations from '../data/destinations'

function DestinationDetails() {
  const { id } = useParams()

  const destination = destinations.find(
    (item) => String(item.id) === id
  )

  const [isFavourite, setIsFavourite] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('helaayaa-favourites') || '[]')
    return saved.includes(Number(id))
  })

  const [selectedImage, setSelectedImage] = useState(null)

  if (!destination) {
    return <Navigate to="/" replace />
  }

  const gallery = destination.gallery || [destination.image]

  const toggleFavourite = () => {
    const saved = JSON.parse(localStorage.getItem('helaayaa-favourites') || '[]')

    let updated

    if (saved.includes(destination.id)) {
      updated = saved.filter((item) => item !== destination.id)
    } else {
      updated = [...saved, destination.id]
    }

    localStorage.setItem('helaayaa-favourites', JSON.stringify(updated))
    setIsFavourite(!isFavourite)
  }

  const changeImage = (direction) => {
    const currentIndex = gallery.indexOf(selectedImage)
    const nextIndex =
      (currentIndex + direction + gallery.length) % gallery.length

    setSelectedImage(gallery[nextIndex])
  }

  return (
    <div className="min-h-screen bg-[#FFFEFA]">

      {/* Back Navigation */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-8 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64716B] hover:text-[#AD713A] transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Explore
        </Link>

        <button
          onClick={toggleFavourite}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all ${
            isFavourite
              ? 'bg-[#F8E8E5] text-[#C65B50]'
              : 'bg-[#F3F0E8] text-[#173F35] hover:bg-[#E9E2D0]'
          }`}
        >
          <Heart size={17} fill={isFavourite ? 'currentColor' : 'none'} />
          {isFavourite ? 'Saved' : 'Save Place'}
        </button>
      </div>

      {/* Hero */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative h-[460px] md:h-[620px] rounded-[30px] overflow-hidden group"
        >
          <img
            src={destination.image}
            alt={destination.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute top-7 left-7 md:top-10 md:left-10">
            <span className="px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest">
              {destination.category}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-7 md:p-14">
            <p className="text-[#E9C58B] text-xs md:text-sm font-bold uppercase tracking-[3px] mb-5">
              Discover Sri Lanka
            </p>

            <h1 className="font-heading text-4xl md:text-7xl lg:text-8xl text-white font-bold max-w-4xl">
              {destination.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-6 text-white/90 text-sm">
              <MapPin size={18} />
              {destination.district}, Sri Lanka

              <span className="w-1.5 h-1.5 rounded-full bg-[#E9C58B]" />

              {destination.category}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[3px] mb-5">
              A Place Worth Discovering
            </p>

            <h2 className="font-heading text-3xl md:text-5xl text-[#173F35] leading-tight mb-8">
              Discover the beauty of {destination.name}.
            </h2>

            <p className="text-[#64716B] text-base md:text-lg leading-9">
              {destination.description}
            </p>

            <p className="mt-6 text-[#64716B] text-base leading-9">
              {destination.introduction}
            </p>
          </motion.div>

          {/* Destination Snapshot */}
          <motion.aside
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="bg-[#F3F0E8] rounded-[28px] p-8 md:p-9">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6">
                <Compass size={23} className="text-[#AD713A]" />
              </div>

              <p className="text-xs uppercase tracking-[2px] font-bold text-[#AD713A] mb-3">
                Travel Snapshot
              </p>

              <h3 className="font-heading text-2xl text-[#173F35] mb-7">
                At a Glance
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin size={19} className="text-[#AD713A] mt-1" />
                  <div>
                    <p className="text-xs text-[#929991] mb-1">Location</p>
                    <p className="font-semibold text-[#173F35]">
                      {destination.district}, Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Compass size={19} className="text-[#AD713A] mt-1" />
                  <div>
                    <p className="text-xs text-[#929991] mb-1">Experience</p>
                    <p className="font-semibold text-[#173F35]">
                      {destination.category}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Camera size={19} className="text-[#AD713A] mt-1" />
                  <div>
                    <p className="text-xs text-[#929991] mb-1">Discover</p>
                    <p className="font-semibold text-[#173F35]">
                      Nature, culture and experiences
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={toggleFavourite}
                className="mt-9 w-full flex items-center justify-center gap-2 bg-[#173F35] text-white py-4 rounded-full text-sm font-bold hover:bg-[#24594B] transition-colors"
              >
                <Heart size={17} fill={isFavourite ? 'currentColor' : 'none'} />
                {isFavourite ? 'Remove from Favourites' : 'Save to Favourites'}
              </button>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="bg-[#F3F0E8] py-20 md:py-24">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">

          <div className="flex items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[3px] mb-4">
                Explore Through Pictures
              </p>

              <h2 className="font-heading text-3xl md:text-5xl text-[#173F35]">
                Moments & Memories
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-2 text-sm text-[#64716B]">
              <ImageIcon size={18} />
              {gallery.length} photographs
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {gallery.map((image, index) => (
              <motion.button
                key={image}
                onClick={() => setSelectedImage(image)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-[25px] overflow-hidden group text-left ${
                  index === 0
                    ? 'md:col-span-2 h-[300px] md:h-[440px]'
                    : 'h-[300px] md:h-[440px]'
                }`}
              >
                <img
                  src={image}
                  alt={`${destination.name} view ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="absolute bottom-5 left-5 text-white flex items-center gap-2 text-sm font-semibold">
                  <Camera size={17} />
                  View photograph
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl mb-12">
          <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[3px] mb-4">
            What Makes It Special
          </p>

          <h2 className="font-heading text-3xl md:text-5xl text-[#173F35]">
            Highlights of {destination.name}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destination.highlights.map((highlight, index) => (
            <motion.div
              key={highlight}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#F3F0E8] rounded-[24px] p-7 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-[#AD713A] mb-6">
                <CheckCircle2 size={21} />
              </div>

              <p className="text-[#173F35] font-semibold leading-7">
                {highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Things To Do */}
      <section className="bg-[#173F35] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">

          <div className="max-w-2xl mb-14">
            <p className="text-[#E9C58B] text-xs font-bold uppercase tracking-[3px] mb-4">
              Make Every Moment Count
            </p>

            <h2 className="font-heading text-3xl md:text-5xl text-white">
              Things to Do in {destination.name}
            </h2>

            <p className="mt-5 text-white/60 leading-8">
              Discover experiences and activities that make this destination special.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {destination.thingsToDo.map((activity, index) => (
              <motion.div
                key={activity}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-5 p-6 md:p-7 rounded-[22px] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#C58B52] flex items-center justify-center text-white">
                  <Mountain size={22} />
                </div>

                <p className="text-white font-semibold leading-7">
                  {activity}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visitor Information */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-24 py-12"
      >
      <div className="mb-14 text-center">
         <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#AD713A]">
           Plan Your Visit
        </p>

        <h2 className="mt-2 font-heading text-3xl font-bold text-[#173F35] md:text-4xl">
           Visitor Information
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
           Everything you need to know before visiting {destination.name}.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E9E2D0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F0E8] text-[#AD713A]">
          <Compass size={23} />
          </div>

          <h3 className="mb-2 text-lg font-bold text-[#173F35]">
            Entrance Fees
          </h3>

          <p className="leading-relaxed text-gray-600">
            {destination.entranceFee}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E9E2D0] bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F0E8] text-[#AD713A]">
            <Clock size={23} />
          </div>

          <h3 className="mb-2 text-lg font-bold text-[#173F35]">
             Opening Hours
          </h3>

          <p className="leading-relaxed text-gray-600">
             {destination.openingHours}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-[#F3F0E8] p-6">
         <div className="flex items-start gap-3">
            <Lightbulb
              size={22}
              className="mt-1 shrink-0 text-[#AD713A]"
            />

           <div>
             <h3 className="mb-2 font-bold text-[#173F35]">
               Helpful Visitor Note
             </h3>

             <p className="leading-relaxed text-gray-700">
               {destination.visitorNote}
             </p>
           </div>
         </div>
      </div>
      </motion.section>



      {/* Travel Guide */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[3px] mb-4">
            Plan Your Journey
          </p>

          <h2 className="font-heading text-3xl md:text-5xl text-[#173F35]">
            Your Travel Guide
          </h2>

          <p className="mt-5 text-[#64716B] leading-8">
            A few helpful things to know before visiting {destination.name}.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Best Time */}
          <div className="bg-[#F3F0E8] rounded-[25px] p-8">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#AD713A] mb-6">
              <CalendarDays size={23} />
            </div>

            <h3 className="font-heading text-2xl text-[#173F35] mb-4">
              Best Time to Visit
            </h3>

            <p className="text-[#64716B] text-sm leading-8">
              {destination.bestTime}
            </p>
          </div>

          {/* Tips */}
          <div className="bg-[#F3F0E8] rounded-[25px] p-8">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#AD713A] mb-6">
              <Lightbulb size={23} />
            </div>

            <h3 className="font-heading text-2xl text-[#173F35] mb-5">
              Travel Tips
            </h3>

            <div className="space-y-4">
              {destination.travelTips.map((tip) => (
                <div key={tip} className="flex gap-3 items-start">
                  <CheckCircle2 size={17} className="text-[#AD713A] mt-1 shrink-0" />
                  <p className="text-[#64716B] text-sm leading-6">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Places */}
      <section className="bg-[#F3F0E8] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">

          <p className="text-[#AD713A] text-xs font-bold uppercase tracking-[3px] mb-4">
            Continue Exploring
          </p>

          <h2 className="font-heading text-3xl md:text-5xl text-[#173F35] mb-10">
            Places Nearby
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {destination.nearbyPlaces.map((place) => (
              <div
                key={place}
                className="bg-white rounded-[22px] p-6 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F3F0E8] flex items-center justify-center text-[#AD713A] shrink-0">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="font-semibold text-[#173F35]">
                    {place}
                  </p>
                  <p className="text-xs text-[#929991] mt-1">
                    Sri Lanka
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#173F35] py-20 px-5 text-center">
        <p className="text-[#E9C79B] text-xs uppercase tracking-[3px] font-bold mb-5">
          Your Sri Lankan Adventure Awaits
        </p>

        <h2 className="font-heading text-3xl md:text-5xl text-white mb-7">
          There's more to discover.
        </h2>

        <p className="text-white/60 max-w-xl mx-auto leading-8 mb-9">
          Keep exploring the beauty, culture and unforgettable experiences
          waiting across Sri Lanka.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#C58B52] text-white px-8 py-4 rounded-full text-sm font-bold hover:bg-[#AD713A] transition-colors"
        >
          Explore More Destinations
          <ArrowUpRight size={18} />
        </Link>
      </section>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-5"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              changeImage(-1)
            }}
            className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft size={25} />
          </button>

          <img
            src={selectedImage}
            alt={`${destination.name} gallery`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
          />

          <button
            onClick={(e) => {
              e.stopPropagation()
              changeImage(1)
            }}
            className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            aria-label="Next image"
          >
            <ChevronRight size={25} />
          </button>
        </div>
      )}

    </div>
  )
}

export default DestinationDetails
