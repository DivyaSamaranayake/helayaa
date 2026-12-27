
import { useState } from 'react'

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
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="h-20 flex items-center justify-between">

          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#00092C] flex items-center justify-center">
              <span className="text-[#F8DE22] text-2xl font-bold">
                හෙ
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-[#00092C] tracking-wide">
                Helayaa
              </h1>
              <p className="text-[10px] text-gray-500 tracking-[2px] uppercase">
                Discover Sri Lanka
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-[#00092C] hover:text-[#C70039] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Explore Button */}
          <div className="hidden lg:block">
            <a
              href="#destinations"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#F94C10] text-white font-semibold text-sm hover:bg-[#C70039] transition-all shadow-md"
            >
              Explore Sri Lanka
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className={`w-6 h-0.5 bg-[#00092C] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-[#00092C] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-[#00092C] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-[#00092C] font-semibold hover:bg-orange-50 hover:text-[#C70039] transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#destinations"
                onClick={() => setMenuOpen(false)}
                className="mt-3 text-center px-5 py-3 rounded-full bg-[#F94C10] text-white font-semibold"
              >
                Explore Sri Lanka
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
