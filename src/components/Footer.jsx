import {
  HeartPulse,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <HeartPulse
                size={30}
                className="text-teal-400"
              />
              <h2 className="text-2xl font-bold">
                Medora
              </h2>
            </div>

            <p className="text-slate-400 leading-relaxed">
              Making healthcare simple and accessible
              for everyone through a better digital
              healthcare experience.
            </p>

            {/* Social Links Placeholder */}
            <div className="flex flex-wrap gap-4 mt-6">
              <span className="text-slate-400 hover:text-teal-400 cursor-pointer">
                Facebook
              </span>
              <span className="text-slate-400 hover:text-teal-400 cursor-pointer">
                Instagram
              </span>
              <span className="text-slate-400 hover:text-teal-400 cursor-pointer">
                Twitter
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li><a href="#home" className="hover:text-teal-400">Home</a></li>
              <li><a href="#services" className="hover:text-teal-400">Services</a></li>
              <li><a href="#doctors" className="hover:text-teal-400">Doctors</a></li>
              <li><a href="#about" className="hover:text-teal-400">About Us</a></li>
              <li><a href="#blood-donation" className="hover:text-teal-400">Blood Donation</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Our Services
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>Doctor Consultation</li>
              <li>Medical Checkup</li>
              <li>Emergency Care</li>
              <li>Blood Donation</li>
              <li>Health Management</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-slate-400">

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-teal-400" />
                <span>support@medora.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-teal-400" />
                <span>+880 1000-000000</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-teal-400" />
                <span>Bangladesh</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-700 mt-12 pt-6 text-center">

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Medora.
            All rights reserved.
          </p>

          <p className="text-slate-500 text-xs mt-2">
            Designed for a healthier tomorrow.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
