import React from 'react'
import Hero from '../components/marketing/Hero'
import FeatureCards from '../components/marketing/FeatureCards'
import AGIShowcase from '../components/marketing/AGIShowcase'
import ProductSlider from '../components/marketing/ProductSlider'
import Testimonials from '../components/marketing/Testimonials'
import CTASection from '../components/marketing/CTASection'

const MarketingLanding = () => {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <FeatureCards />
      <AGIShowcase />
      <ProductSlider />
      <Testimonials />
      <CTASection />
    </main>
  )
}

export default MarketingLanding
