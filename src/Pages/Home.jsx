import React from 'react'
import Navbar from '../component/Navbar'
import HeroSection from '../component/HeroSection'
import Testimonials from '../component/Testimonials'
import Arrival from '../component/Arrival'
import FeaturedProduct from '../component/FeaturedProduct'
import Bestseller from '../component/BestSeller'
import Brands from '../component/Brands'
import Footer from '../component/Footer'

function Home() {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <Testimonials/>
      <Arrival/>
      <FeaturedProduct/>
      <Bestseller/>
     <Brands/>
     <Footer/>
    </div>
  )
}

export default Home
