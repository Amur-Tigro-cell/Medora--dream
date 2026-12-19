import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HeartPulse, Menu, X } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '/#home' },
    { label: 'Services', href: '/#services' },
    { label: 'Doctors', href: '/#doctors' },
    { label: 'About', href: '/#about' },
    { label: 'Blood Donation', href: '/#blood-donation' },
  ]

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <HeartPulse size={30} className="text-teal-700" />
          <span className="text-2xl font-bold text-slate-900">
            Medora
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-slate-600 hover:text-teal-700 transition"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            className="text-sm font-semibold text-slate-700 hover:text-teal-700"
            onClick={() => alert('বাংলা ভাষা শিগগিরই যুক্ত করা হবে।')}
          >
            বাংলা
          </button>

          <Link
            to="/login"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-teal-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-800 transition"
          >
            Get Started
          </Link>
        </div>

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

      {isOpen && (
        <div className="md:hidden px-6 pb-5 border-t border-slate-100">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={closeMenu}
              className="block py-3 text-slate-700 font-medium hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/login"
            onClick={closeMenu}
            className="block py-3 text-teal-700 font-semibold"
          >
            Login
          </Link>

          <Link
            to="/register"
            onClick={closeMenu}
            className="block text-center mt-3 bg-teal-700 text-white py-3 rounded-lg font-semibold"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
