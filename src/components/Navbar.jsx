
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Compass } from 'lucide-react'
import { useLocation } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Destinations', href: '#destinations', id: 'destinations' },
    { name: 'Explore', href: '#explore', id: 'explore' },
    { name: 'About Us', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  useEffect(() => {
    setMenuOpen(false)

    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 150

      let currentSection = 'home'

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id)

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = link.id
        }
      })

      setActiveSection(currentSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [location.pathname])

  const getLinkHref = (href) => {
    return location.pathname === '/' ? href : `/${href}`
  }

  const isHomePage = location.pathname === '/'

  return (
    <header className="sticky top-0 z-50 bg-[#FFFEFA]/95 backdrop-blur-xl border-b border-[#173F35]/10">
      <nav className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="h-[82px] flex items-center justify-between">

          {/* Brand */}
          <a href={getLinkHref('#home')} className="flex items-center gap-3">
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
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive =
                isHomePage && activeSection === link.id

              return (
                <a
                  key={link.name}
                  href={getLinkHref(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-4 py-2.5 rounded-full text-[13px] font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-[#173F35] text-white shadow-sm'
                      : 'text-[#354B43] hover:bg-[#E9E2D0]/70 hover:text-[#AD713A]'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </div>

          {/* Explore Button */}
          <div className="hidden lg:block">
            <a
              href={getLinkHref('#destinations')}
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
              <div className="pb-6 pt-3 border-t border-[#173F35]/10 flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive =
                    isHomePage && activeSection === link.id

                  return (
                    <a
                      key={link.name}
                      href={getLinkHref(link.href)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`px-4 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#173F35] text-white'
                          : 'text-[#173F35] hover:bg-[#E9E2D0]/60'
                      }`}
                    >
                      {link.name}
                    </a>
                  )
                })}

                <a
                  href={getLinkHref('#destinations')}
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
