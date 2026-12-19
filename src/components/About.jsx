import {
  HeartPulse,
  ShieldCheck,
  Users,
  Clock,
  ArrowRight,
} from 'lucide-react'

function About() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Trusted Healthcare',
      description:
        'Access reliable healthcare information and services.',
    },
    {
      icon: Users,
      title: 'Experienced Professionals',
      description:
        'Connect with dedicated healthcare professionals.',
    },
    {
      icon: Clock,
      title: 'Convenient Access',
      description:
        'Explore healthcare services whenever you need them.',
    },
  ]

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div>
            <p className="text-teal-700 font-semibold mb-3">
              ABOUT MEDORA
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Making Healthcare
              <span className="text-teal-700">
                {' '}Simple and Accessible
              </span>
            </h2>

            <p className="text-slate-600 leading-relaxed mt-6">
              Medora is a healthcare platform designed to
              make healthcare services easier to discover
              and manage. We aim to connect patients with
              healthcare professionals through a simple
              digital experience.
            </p>

            <p className="text-slate-600 leading-relaxed mt-4">
              From discovering doctors to exploring
              healthcare services, Medora brings important
              healthcare resources together in one place.
            </p>

            <button className="inline-flex items-center gap-2 mt-8 bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-xl font-semibold transition">
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Right Content */}
          <div className="bg-teal-50 rounded-3xl p-8 md:p-10">

            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <HeartPulse
                size={42}
                className="text-teal-700 mb-4"
              />

              <h3 className="text-2xl font-bold text-slate-900">
                Your Health Matters
              </h3>

              <p className="text-slate-600 mt-3 leading-relaxed">
                A simpler way to explore healthcare,
                connect with professionals, and manage
                your healthcare journey.
              </p>
            </div>

            <div className="space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4"
                  >
                    <div className="bg-white p-3 rounded-xl">
                      <Icon
                        size={23}
                        className="text-teal-700"
                      />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        {feature.title}
                      </h4>

                      <p className="text-sm text-slate-600 mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About
