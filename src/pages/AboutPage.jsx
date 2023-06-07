import React from 'react'
import About from './About'
import Team from '../components/about/Team'
import FAQ from '../components/about/FAQ'
import BreadCramps from '../components/BreadCramps'

function AboutPage() {
  return (
    <>
    <BreadCramps title={"About-Wara"}/>
    <About/>
    <Team/>
    <FAQ/>
    </>
  )
}

export default AboutPage
