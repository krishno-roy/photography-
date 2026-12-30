import React from 'react'
import HeroSection from './componetn/HeroSection'
import AboutSection from './componetn/AboutSection'
import ServiceSection from './componetn/ServiceSection'
import ServicesSection from './componetn/ServicesSection'
import CtaSection from './componetn/CtaSection'
import FooterSection from './componetn/FooterSection'
import Form from './componetn/Form'
import PricingSection from './componetn/PricingSection'
import Testimonials from './componetn/Testimonials'
import TeamSection from './componetn/TeamSection'
import VideoSection from './componetn/VideoSection'


const App = () => {
  return (
    <div>
     
      <HeroSection/>
      <AboutSection/>
      <Form/>
      <ServiceSection/>
      <ServicesSection/>
       <VideoSection/>
      <TeamSection/>
      <Testimonials/>
      <PricingSection/>
      <CtaSection/>
      <FooterSection/>
    </div>
  )
}

export default App

