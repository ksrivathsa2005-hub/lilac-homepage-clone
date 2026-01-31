import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import AloneSection from './components/AloneSection'
import LilacIntro from './components/LilacIntro'
import Specialties from './components/Specialties'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Intro />
      <AloneSection />
      <LilacIntro />
      <Specialties />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}


export default App
