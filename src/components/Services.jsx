import {
  Stethoscope,
  HeartPulse,
  CalendarCheck,
  FlaskConical,
  Ambulance,
  ShieldCheck,
} from 'lucide-react'

function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Consultation',
      description:
        'Get professional guidance for your everyday healthcare needs.',
    },
    {
      icon: HeartPulse,
      title: 'Specialist Care',
      description:
        'Connect with experienced healthcare specialists.',
    },
    {
      icon: CalendarCheck,
      title: 'Online Appointment',
      description:
        'Book appointments easily and manage your visits.',
    },
    {
      icon: FlaskConical,
      title: 'Diagnostic Services',
      description:
        'Access information about essential diagnostic services.',
    },
    {
      icon: Ambulance,
      title: 'Emergency Support',
      description:
        'Find guidance on accessing emergency healthcare support.',
    },
    {
      icon: ShieldCheck,
      title: 'Health Guidance',
      description:
        'Explore helpful information for informed health decisions.',
    },
  ]

  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-teal-700 font-semibold mb-3">
            OUR SERVICES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Healthcare Services for Everyone
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            Discover accessible healthcare services designed
            to support your health journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.title}
                className="p-7 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-teal-100 transition duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-5">
                  <Icon
                    size={28}
                    className="text-teal-700"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="text-slate-600 mt-3 leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Services
