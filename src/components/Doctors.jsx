import {
  Star,
  CalendarCheck,
  Stethoscope,
} from 'lucide-react'

function Doctors() {
  const doctors = [
    {
      name: 'Dr. Sarah Ahmed',
      specialty: 'Cardiologist',
      experience: '10+ Years Experience',
      rating: '4.9',
    },
    {
      name: 'Dr. Michael Rahman',
      specialty: 'Neurologist',
      experience: '8+ Years Experience',
      rating: '4.8',
    },
    {
      name: 'Dr. Emily Khan',
      specialty: 'Dermatologist',
      experience: '7+ Years Experience',
      rating: '4.9',
    },
  ]

  return (
    <section
      id="doctors"
      className="py-20 md:py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-teal-700 font-semibold mb-3">
            OUR DOCTORS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Meet Our Experienced Doctors
          </h2>

          <p className="text-slate-600 mt-4 leading-relaxed">
            Connect with healthcare professionals dedicated
            to supporting your wellbeing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-xl transition duration-300"
            >
              <div className="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center mb-6">
                <Stethoscope
                  size={36}
                  className="text-teal-700"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {doctor.name}
              </h3>

              <p className="text-teal-700 font-medium mt-2">
                {doctor.specialty}
              </p>

              <p className="text-sm text-slate-500 mt-3">
                {doctor.experience}
              </p>

              <div className="flex items-center gap-2 mt-4">
                <Star
                  size={17}
                  className="text-amber-500 fill-amber-500"
                />
                <span className="font-semibold text-slate-700">
                  {doctor.rating}
                </span>
                <span className="text-sm text-slate-400">
                  Rating
                </span>
              </div>

              <button className="w-full mt-6 flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white py-3 rounded-xl font-semibold transition">
                <CalendarCheck size={18} />
                Book Appointment
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Doctors
