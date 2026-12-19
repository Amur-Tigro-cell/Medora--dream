import {
  HeartPulse,
  LayoutDashboard,
  CalendarDays,
  FileText,
  UserRound,
  Settings,
  LogOut,
  Clock,
  Activity,
  Stethoscope,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

function PatientDashboard() {
  const menuItems = [
    { label: 'Overview', icon: LayoutDashboard, href: '#overview' },
    { label: 'Appointments', icon: CalendarDays, href: '#appointments' },
    { label: 'Medical Records', icon: FileText, href: '#medical-records' },
    { label: 'My Profile', icon: UserRound, href: '#profile' },
    { label: 'Settings', icon: Settings, href: '#settings' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col p-6">

        <div className="flex items-center gap-2 mb-10">
          <HeartPulse size={30} className="text-teal-700" />
          <span className="text-2xl font-bold text-slate-900">
            Medora
          </span>
        </div>

        <p className="text-xs font-semibold text-slate-400 uppercase mb-4">
          Patient Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition"
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <a
            href="/login"
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg"
          >
            <LogOut size={20} />
            Logout
          </a>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Patient Dashboard
            </h1>
            <p className="text-slate-500 mt-1">
              Welcome to your Medora health dashboard.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-teal-100 flex items-center justify-center">
              <UserRound className="text-teal-700" />
            </div>
            <div className="hidden sm:block">
              <p className="font-semibold text-slate-800">
                Demo Patient
              </p>
              <p className="text-xs text-slate-500">
                Patient Account
              </p>
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section
          id="overview"
          className="bg-teal-700 rounded-2xl p-6 md:p-8 text-white mb-8"
        >
          <h2 className="text-2xl font-bold mb-2">
            Hello, Demo Patient!
          </h2>
          <p className="text-teal-100">
            Manage your appointments and health information in one place.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500">Appointments</span>
              <CalendarDays className="text-teal-700" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900">02</h3>
            <p className="text-sm text-slate-400 mt-1">Demo information</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500">Medical Records</span>
              <FileText className="text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900">03</h3>
            <p className="text-sm text-slate-400 mt-1">Demo information</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-500">Health Overview</span>
              <Activity className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Available</h3>
            <p className="text-sm text-slate-400 mt-1">Demo dashboard status</p>
          </div>

        </section>

        {/* Appointments */}
        <section
          id="appointments"
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8"
        >

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Upcoming Appointments
            </h2>
            <CalendarDays className="text-teal-700" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                <Stethoscope className="text-teal-700" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">
                  Demo Doctor
                </h3>
                <p className="text-sm text-slate-500">
                  General Consultation
                </p>
              </div>
            </div>

            <div className="text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <CalendarDays size={16} />
                Demo Date
              </p>
              <p className="flex items-center gap-2 mt-1">
                <Clock size={16} />
                Demo Time
              </p>
            </div>

            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
              Pending
            </span>
          </div>

        </section>

        {/* Medical Records */}
        <section
          id="medical-records"
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Medical Information
          </h2>

          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              This section will display patient medical records after secure
              backend integration.
            </p>
          </div>
        </section>

        {/* Profile */}
        <section
          id="profile"
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Patient Profile
            </h2>
            <UserRound className="text-teal-700" size={24} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <UserRound size={18} className="text-teal-700" />
                <p className="text-sm text-slate-500">Full Name</p>
              </div>
              <p className="font-semibold text-slate-800">
                Demo Patient
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Mail size={18} className="text-teal-700" />
                <p className="text-sm text-slate-500">Email Address</p>
              </div>
              <p className="font-semibold text-slate-800">
                demo@example.com
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Phone size={18} className="text-teal-700" />
                <p className="text-sm text-slate-500">Phone Number</p>
              </div>
              <p className="font-semibold text-slate-800">
                +880 1XXXXXXXXX
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={18} className="text-teal-700" />
                <p className="text-sm text-slate-500">Address</p>
              </div>
              <p className="font-semibold text-slate-800">
                Demo Address, Bangladesh
              </p>
            </div>

          </div>

          <p className="text-xs text-slate-400 mt-5">
            These are sample details. Real patient information will be loaded
            securely from the backend after authentication is implemented.
          </p>
        </section>

        {/* Settings */}
        <section
          id="settings"
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <Settings className="text-teal-700" size={22} />
            <h2 className="text-xl font-bold text-slate-900">
              Account Settings
            </h2>
          </div>

          <p className="text-slate-500 text-sm">
            Account preferences and security settings will be available here.
          </p>
        </section>

      </main>
    </div>
  )
}

export default PatientDashboard
