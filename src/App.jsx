import { Home } from 'lucide-react'
import './App.css'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import HomePageMenu from './components/HomePageMenu'
import AboutUsSection from './components/About'
import ContactSection from './components/Contact'



function App() {
  return (
    <div className='overflow-x-hidden'>
      {/* <-- NAVBAR --> */}
      <Navbar />
      {/* <-- HERO SLIDER --> */}
      <HeroSlider/>
      {/* <-- MENU --> */}
      <HomePageMenu />
      {/* <-- ABOUT US --> */}
      <AboutUsSection/>
      {/* <-- CONTACT US --> */}
      <ContactSection />
    </div>
  )
}

export default App
