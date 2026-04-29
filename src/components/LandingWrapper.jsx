import React from 'react'
import { useApp } from '../context/AppContext'
import { useLenis } from '../hooks/useLenis'
import Navbar from './Navbar'
import Hero from './Hero'
import Marquee from './Marquee'
import HowItWorks from './HowItWorks'
import FeaturedSkills from './FeaturedSkills'
import Testimonial from './Testimonial'
import CtaFooter from './CtaFooter'

export default function LandingWrapper() {
  useLenis()
  const { setScreen } = useApp()

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar onJoin={() => setScreen('login')} />
      <div onClick={(e) => {
        // Catch any "Join Free" or "Start Swapping" button clicks
        if (e.target.closest('button') &&
          (e.target.closest('button').textContent.includes('Join') ||
           e.target.closest('button').textContent.includes('Swapping') ||
           e.target.closest('button').textContent.includes('Access'))) {
          setScreen('login')
        }
      }}>
        <Hero />
        <Marquee />
        <HowItWorks />
        <FeaturedSkills />
        <Testimonial />
        <CtaFooter />
      </div>
    </div>
  )
}
