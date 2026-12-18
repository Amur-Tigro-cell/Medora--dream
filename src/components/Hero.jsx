import {
  HeartPulse,
  CalendarCheck,
  ShieldCheck,
  ArrowRight,
  Activity,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-teal-100 rounded-full px-4 py-2 shadow-sm mb-7">
              <HeartPulse size={17} className="text-teal-700" />
              <span className="text-sm font-semibold text-teal-800">
                Your Health, Our Priority
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
              Better Care.
              <span className="block text-teal-700">
                Better Living.
              </span>
            </h1>

            <p className="text-slate-600 text-lg leading-relaxed mt-7 max-w-xl">
              Discover trusted healthcare services, connect with
              experienced professionals, and take control of your
              healthcare journey with Medora.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <button className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-teal-700/20 transition">
                Get Started
                <ArrowRight size={18} />
              </button>

              <button className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-7 py-4 rounded-xl font-semibold transition">
                Explore Services
              </button>
            </div>

            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-teal-700" size={21} />
                <span className="text-sm text-slate-600">
                  Trusted Care
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarCheck className="text-teal-700" size={21} />
                <span className="text-sm text-slate-600">
                  Easy Booking
                </span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-teal-100 rounded-full blur-3xl opacity-70" />

            <div className="relative bg-white border border-slate-100 rounded-3xl shadow-2xl shadow-slate-200/70 p-8 md:p-10 w-full max-w-md">

              <div className="flex justify-between items-center mb-10">
                <div>
                  <p className="text-sm text-slate-500">
                    Welcome to
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Medora Care
                  </h2>
                </div>

                <div className="bg-teal-50 p-3 rounded-2xl">
                  <HeartPulse size={30} className="text-teal-700" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl p-8 text-white text-center">
                <Activity size={55} className="mx-auto mb-4" />
                <h3 className="text-xl font-bold">
                  Your Health Matters
                </h3>
                <p className="text-teal-100 text-sm mt-2">
                  Healthcare made simple and accessible.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <ShieldCheck className="text-teal-700 mb-2" />
                  <p className="font-semibold text-slate-800 text-sm">
                    Trusted Services
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <CalendarCheck className="text-teal-700 mb-2" />
                  <p className="font-semibold text-slate-800 text-sm">
                    Easy Appointments
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
