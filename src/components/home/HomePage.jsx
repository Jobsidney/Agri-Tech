import React from 'react'
import Hero from '../Hero'
import About from '../../pages/About'
import WhyChoose from '../WhyChoose'
import Gallery from '../Gallery'
import Products from '../Products'
import Contact from '../Contact'
import BlogSection from '../BlogSection'

function HomePage() {
  return (
    <>
    <Hero/>
    <About/>
    <WhyChoose/>
    <Gallery/>
    <Products/>
    <Contact/>
    <BlogSection/>
    </>
  )
}

export default HomePage