import { HeartPulse, User, Mail, Phone, LockKeyhole } from 'lucide-react'

function Register() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-6 text-center">
          <div className="mb-3 flex justify-center">
            <HeartPulse size={42} className="text-teal-700" />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Create Account
          </h1>

          <p className="mt-2 text-slate-500">
            Join Medora as a patient
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-3">
              <User size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-3">
              <Phone size={18} className="text-slate-400" />
              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-3">
              <LockKeyhole size={18} className="text-slate-400" />
              <input
                type="password"
                placeholder="Create a password"
                required
                minLength={8}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Confirm Password
            </label>
            <div className="flex items-center rounded-lg border border-slate-300 px-3">
              <LockKeyhole size={18} className="text-slate-400" />
              <input
                type="password"
                placeholder="Confirm your password"
                required
                minLength={8}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-700 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <a href="/login" className="font-semibold text-teal-700">
            Login
          </a>
        </p>

      </div>
    </div>
  )
}

export default Register
