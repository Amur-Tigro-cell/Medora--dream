import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Doctors from './components/Doctors'
import About from './components/About'
import BloodDonation from './components/BloodDonation'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Doctors />
      <About />
      <BloodDonation />
      <Footer />
    </div>
  )
}

export default App
