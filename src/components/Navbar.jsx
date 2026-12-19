import { useState } from 'react'
import { HeartPulse, Menu, X } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Doctors', href: '#doctors' },
    { label: 'About', href: '#about' },
    { label: 'Blood Donation', href: '#blood-donation' },
  ]

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <HeartPulse size={30} className="text-teal-700" />
          <span className="text-2xl font-bold text-slate-900">
            Medora
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-teal-700 transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            className="text-sm font-semibold text-slate-700 hover:text-teal-700"
            onClick={() => alert('বাংলা ভাষা শিগগিরই যুক্ত করা হবে।')}
          >
            বাংলা
          </button>

          <button
            type="button"
            onClick={() => alert('Patient Login and Registration will be added soon.')}
            className="bg-teal-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-800 transition"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden px-6 pb-5 border-t border-slate-100">

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="block py-3 text-slate-700 font-medium hover:text-teal-700"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              closeMenu()
              alert('Patient Login and Registration will be added soon.')
            }}
            className="w-full mt-3 bg-teal-700 text-white py-3 rounded-lg font-semibold"
          >
            Get Started
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
