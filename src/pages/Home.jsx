import React, { useEffect } from 'react'
import HeroSection from '../sections/HeroSection'
import ServicesSection from '../sections/ServicesSection'
import AboutSection from '../sections/AboutSection'
import ProjectsSection from '../sections/ProjectsSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import ProcessSection from '../sections/ProcessSection'
import WhyChooseSection from '../sections/WhyChooseSection'
import ContactSection from '../sections/ContactSection'

export default function Home({ initialSection }) {
  useEffect(() => {
    const targetId =
      initialSection || (window.location.hash ? window.location.hash.slice(1) : null)
    if (targetId) {
      const el = document.getElementById(targetId)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 60)
      }
    }
  }, [initialSection])

  return (
    <div className="ws-page">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ProcessSection />
      <WhyChooseSection />
      <ContactSection />
    </div>
  )
}
