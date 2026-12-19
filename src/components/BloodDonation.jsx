import {
  Heart,
  Droplet,
  Users,
  ArrowRight,
} from 'lucide-react'

function BloodDonation() {
  return (
    <section
      id="blood-donation"
      className="py-20 md:py-28 bg-red-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>
            <p className="text-red-600 font-semibold mb-3">
              BLOOD DONATION
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Donate Blood,
              <span className="text-red-600">
                {' '}Save Lives
              </span>
            </h2>

            <p className="text-slate-600 leading-relaxed mt-6">
              Your blood donation can make a meaningful
              difference. Join our donor community and
              help connect people with blood donation
              resources when they need them.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <button className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition">
                Become a Donor
                <ArrowRight size={18} />
              </button>

              <button className="inline-flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-100 px-6 py-3 rounded-xl font-semibold transition">
                Find Blood Donors
              </button>

            </div>
          </div>

          {/* Right Content */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">

            <div className="bg-red-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Heart
                size={34}
                className="text-red-600"
              />
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Every Drop Matters
            </h3>

            <p className="text-slate-600 mt-3 leading-relaxed">
              A community of voluntary blood donors can
              help make blood donation resources easier
              to discover.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-red-50 rounded-2xl p-5">
                <Droplet
                  size={28}
                  className="text-red-600 mb-3"
                />
                <h4 className="font-bold text-slate-900">
                  Blood Groups
                </h4>
                <p className="text-sm text-slate-600 mt-1">
                  8 Main Types
                </p>
              </div>

              <div className="bg-red-50 rounded-2xl p-5">
                <Users
                  size={28}
                  className="text-red-600 mb-3"
                />
                <h4 className="font-bold text-slate-900">
                  Donor Community
                </h4>
                <p className="text-sm text-slate-600 mt-1">
                  Join Together
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default BloodDonation
