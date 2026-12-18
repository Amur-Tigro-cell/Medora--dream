
import { HeartPulse, Pill, Stethoscope } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">

        <HeartPulse
          size={55}
          className="text-teal-700 mx-auto mb-5"
        />

        <h1 className="text-3xl font-bold text-slate-800">
          Medora
        </h1>

        <p className="text-slate-500 mt-3">
          Healthcare services made simpler.
        </p>

        <div className="flex justify-center gap-6 mt-6 text-teal-700">
          <Pill size={25} />
          <Stethoscope size={25} />
        </div>

        <button className="bg-teal-700 text-white px-6 py-3 rounded-lg mt-7 hover:bg-teal-800 transition">
          Get Started
        </button>

      </div>

    </div>
  )
}

export default App
