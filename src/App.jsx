import NavBar from './components/NavBar'
import Hero from './components/Hero'
import SectionOverview from './components/Section1_Overview'
import SectionPrinciples from './components/Section2_Principles'
import SectionMonitoring from './components/Section3_Monitoring'
import SectionTechnical from './components/Section4_Technical'
import SectionImplementation from './components/Section5_Implementation'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <SectionOverview />
        <SectionPrinciples />
        <SectionMonitoring />
        <SectionTechnical />
        <SectionImplementation />
      </main>
      <Footer />
    </>
  )
}
