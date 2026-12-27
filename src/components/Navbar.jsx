
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Compass } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Explore', href: '#explore' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#FFFEFA]/95 backdrop-blur-xl border-b border-[#173F35]/10">
      <nav className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="h-[82px] flex items-center justify-between">

          {/* Brand */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#173F35] flex items-center justify-center shadow-md">
              <span className="text-[#E9C58B] text-2xl font-bold">
                හෙ
              </span>
            </div>

            <div>
              <h1 className="text-[25px] font-extrabold tracking-tight text-[#173F35]">
                Helayaa
              </h1>
              <p className="text-[9px] font-bold tracking-[2.5px] text-[#A17A4B] uppercase -mt-1">
                Discover Sri Lanka
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-[13px] font-semibold text-[#354B43] hover:text-[#B77945] transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#C58B52] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Explore Button */}
          <div className="hidden lg:block">
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C58B52] text-white text-sm font-bold hover:bg-[#AD713A] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <Compass size={17} />
              Explore Sri Lanka
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-11 h-11 rounded-xl flex items-center justify-center text-[#173F35] hover:bg-[#E9E2D0]/60 transition-colors"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pb-6 pt-2 border-t border-[#173F35]/10 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3.5 rounded-xl text-sm font-semibold text-[#173F35] hover:bg-[#E9E2D0]/60 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="#destinations"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#C58B52] text-white font-bold text-sm"
                >
                  <Compass size={17} />
                  Explore Sri Lanka
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navbar
