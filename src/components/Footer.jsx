
import { motion } from 'framer-motion'
import {
  Compass,
  MapPin,
  Mail,
  Phone,
  ArrowUp,
  Heart,
} from 'lucide-react'

function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Explore', href: '#explore' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
  ]

  const popularPlaces = [
    'Sigiriya',
    'Ella',
    'Mirissa',
    'Galle Fort',
    'Yala National Park',
  ]

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="bg-[#12352D] text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-20 pb-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E9C58B] flex items-center justify-center shadow-lg">
                <span className="text-[#173F35] text-2xl font-bold">
                  හෙ
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Helayaa
                </h2>
                <p className="text-[9px] font-bold tracking-[2.5px] text-[#E9C58B] uppercase">
                  Discover Sri Lanka
                </p>
              </div>
            </a>

            <p className="mt-7 text-sm text-white/60 leading-8 max-w-xs">
              Discover the beauty, culture and unforgettable experiences
              of Sri Lanka. Your journey begins with Helayaa.
            </p>

            <p className="mt-5 text-[#E9C58B] font-heading italic text-xl">
              ආයුබෝවන්!
            </p>

            <div className="flex items-center gap-3 mt-7">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/15 text-xs text-white/70 hover:bg-[#C58B52] hover:text-white transition-all">
                Instagram
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/15 text-xs text-white/70 hover:bg-[#C58B52] hover:text-white transition-all">
                Facebook
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer"
                className="px-4 py-2 rounded-full border border-white/15 text-xs text-white/70 hover:bg-[#C58B52] hover:text-white transition-all">
                YouTube
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-7">Quick Links</h3>

            <div className="space-y-4">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-white/60 hover:text-[#E9C58B] hover:translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-lg font-bold mb-7">
              Popular Destinations
            </h3>

            <div className="space-y-4">
              {popularPlaces.map((place) => (
                <a
                  key={place}
                  href="#destinations"
                  className="block text-sm text-white/60 hover:text-[#E9C58B] hover:translate-x-1 transition-all duration-300"
                >
                  {place}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-7">Get in Touch</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={19} className="text-[#E9C58B] shrink-0 mt-1" />
                <p className="text-sm text-white/60 leading-7">
                  Discover Sri Lanka
                  <br />
                  The Pearl of the Indian Ocean
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Mail size={19} className="text-[#E9C58B] shrink-0" />
                <a href="mailto:hello@helaayaa.com"
                  className="text-sm text-white/60 hover:text-[#E9C58B] transition-colors">
                  hello@helaayaa.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Phone size={19} className="text-[#E9C58B] shrink-0" />
                <a href="tel:+94771234567"
                  className="text-sm text-white/60 hover:text-[#E9C58B] transition-colors">
                  +94 77 123 4567
                </a>
              </div>
            </div>

            <a href="#contact"
              className="inline-flex items-center gap-2 mt-8 text-sm font-bold text-[#E9C58B] hover:text-white transition-colors">
              Contact Us <Compass size={16} />
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10" />

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-xs text-white/45 text-center md:text-left">
            © {new Date().getFullYear()} Helayaa. All rights reserved.
          </p>

          <p className="text-xs text-white/45 flex items-center gap-2">
            Made with
            <Heart size={13} className="text-[#D66B4D] fill-[#D66B4D]" />
            for Sri Lanka
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-bold text-[#E9C58B] hover:text-white transition-colors"
          >
            Back to Top
            <span className="w-9 h-9 rounded-full border border-[#E9C58B]/30 flex items-center justify-center">
              <ArrowUp size={16} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
