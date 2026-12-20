import { useState } from 'react'
import {
  HeartPulse,
  CalendarDays,
  Clock,
  Stethoscope,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function BookAppointment() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: '',
  })

  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [savedAppointment, setSavedAppointment] = useState(null)

  const doctors = [
    {
      id: 'doctor1',
      name: 'Dr. Sarah Ahmed',
      specialty: 'Cardiologist',
    },
    {
      id: 'doctor2',
      name: 'Dr. Rahim Hasan',
      specialty: 'General Physician',
    },
    {
      id: 'doctor3',
      name: 'Dr. Nusrat Jahan',
      specialty: 'Dermatologist',
    },
    {
      id: 'doctor4',
      name: 'Dr. Tanvir Islam',
      specialty: 'Neurologist',
    },
  ]

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ]

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const selectedDoctor = doctors.find(
      (doctor) => doctor.id === formData.doctor
    )

    if (!selectedDoctor) return

    const newAppointment = {
      id: `appointment-${Date.now()}`,
      doctor: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: formData.date,
      time: formData.time,
      reason: formData.reason,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    }

    try {
      const existingAppointments = JSON.parse(
        localStorage.getItem('medoraAppointments') || '[]'
      )

      const updatedAppointments = [
        ...existingAppointments,
        newAppointment,
      ]

      localStorage.setItem(
        'medoraAppointments',
        JSON.stringify(updatedAppointments)
      )

      setSavedAppointment(newAppointment)
      setBookingSuccess(true)
    } catch (error) {
      console.error('Appointment could not be saved:', error)
      alert('Appointment could not be saved. Please try again.')
    }
  }

  if (bookingSuccess && savedAppointment) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-sm border border-slate-100 p-8 text-center">

          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={42} className="text-green-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Appointment Request Submitted!
          </h1>

          <p className="text-slate-500 mb-6">
            Your appointment request has been saved successfully.
          </p>

          <div className="bg-slate-50 rounded-xl p-5 text-left space-y-3 mb-6">

            <p>
              <span className="text-slate-500">Doctor: </span>
              <strong>{savedAppointment.doctor}</strong>
            </p>

            <p>
              <span className="text-slate-500">Specialty: </span>
              <strong>{savedAppointment.specialty}</strong>
            </p>

            <p>
              <span className="text-slate-500">Date: </span>
              <strong>{savedAppointment.date}</strong>
            </p>

            <p>
              <span className="text-slate-500">Time: </span>
              <strong>{savedAppointment.time}</strong>
            </p>

            <p>
              <span className="text-slate-500">Reason: </span>
              <strong>{savedAppointment.reason}</strong>
            </p>

            <p>
              <span className="text-slate-500">Status: </span>
              <strong className="text-amber-600">
                {savedAppointment.status}
              </strong>
            </p>

          </div>

          <button
            onClick={() => navigate('/patient/dashboard')}
            className="w-full bg-teal-700 text-white py-3 rounded-lg hover:bg-teal-800 transition font-medium"
          >
            Back to Dashboard
          </button>

        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-5 md:px-10 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">

          <Link to="/patient/dashboard" className="flex items-center gap-2">
            <HeartPulse size={30} className="text-teal-700" />
            <span className="text-2xl font-bold text-slate-900">
              Medora
            </span>
          </Link>

          <Link
            to="/patient/dashboard"
            className="flex items-center gap-2 text-slate-600 hover:text-teal-700 transition"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Dashboard</span>
          </Link>

        </div>
      </nav>

      {/* Booking Form */}
      <main className="max-w-3xl mx-auto px-5 py-10">

        <div className="mb-8">
          <p className="text-teal-700 font-semibold text-sm mb-2">
            PATIENT SERVICES
          </p>

          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Book an Appointment
          </h1>

          <p className="text-slate-500">
            Select a doctor and choose your preferred appointment time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-6"
        >

          {/* Doctor Selection */}
          <div>
            <label className="flex items-center gap-2 text-slate-800 font-semibold mb-3">
              <Stethoscope size={19} className="text-teal-700" />
              Select Doctor
            </label>

            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Choose a doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </div>

          {/* Date Selection */}
          <div>
            <label className="flex items-center gap-2 text-slate-800 font-semibold mb-3">
              <CalendarDays size={19} className="text-teal-700" />
              Appointment Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toLocaleDateString('en-CA')}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Time Selection */}
          <div>
            <label className="flex items-center gap-2 text-slate-800 font-semibold mb-3">
              <Clock size={19} className="text-teal-700" />
              Preferred Time
            </label>

            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Choose a time slot</option>

              {timeSlots.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-slate-800 font-semibold mb-3">
              Appointment Reason
            </label>

            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              required
              rows="4"
              maxLength={500}
              placeholder="Briefly describe why you want to book this appointment..."
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />

            <p className="text-xs text-slate-400 mt-1">
              Maximum 500 characters.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-teal-700 text-white py-3 rounded-lg hover:bg-teal-800 transition font-semibold"
          >
            Submit Appointment Request
          </button>

          <p className="text-xs text-slate-400 text-center">
            Demo mode: Appointment data is stored in this browser only.
          </p>

        </form>
      </main>
    </div>
  )
}

export default BookAppointment
