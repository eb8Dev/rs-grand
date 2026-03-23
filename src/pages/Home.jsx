import React from 'react'
import Hero from '../components/Hero'
import Gallery from '../components/Gallery'
import Categories from '../components/Categories'
import Amenities from '../components/Amenities'
import PricingCalculator from '../components/PricingCalculator'
import Pricing from '../components/Pricing'
import FoodMenu from '../components/FoodMenu'
import ResidentGuidelines from '../components/ResidentGuidelines'
import Testimonials from '../components/Testimonials'
import Location from '../components/Location'
import Contact from '../components/Contact'

function Home() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>
      
      <Gallery />
      
      <Categories />
      
      <Amenities />
      
      <PricingCalculator />
      
      <Pricing />

      <FoodMenu />

      <ResidentGuidelines />
      
      <Testimonials />
      
      <section id="location">
        <Location />
      </section>
      
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}

export default Home
